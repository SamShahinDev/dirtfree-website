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
  DollarSign,
  TreePine,
  Leaf
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TheWoodlandsServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Is it really worth the drive from Houston to The Woodlands?",
      answer: "165+ Woodlands families think so! Here's why: We bring professional TRUCK POWERED equipment (10x more powerful than portable machines) and chemical-free Super Water technology (nobody else has this). Many local companies use portable consumer-grade equipment and harsh chemicals. The quality difference is significant. Woodlands customers tell us: 'Worth every penny.'"
    },
    {
      question: "How long does it take to get to The Woodlands?",
      answer: "Average 55 minutes from our Houston base to most Woodlands villages. Grogan's Mill/Research Forest: 50-55 min. Central villages (Cochran's Crossing, Panther Creek): 55 min. Creekside Park/northern areas: 55-60 min. We know the best routes and account for the drive when scheduling."
    },
    {
      question: "Do you charge extra to come to The Woodlands?",
      answer: "No! There's no travel surcharge or extra fee for The Woodlands service. Our pricing is the same as Houston-area customers. The 55-minute drive is part of our service commitment to The Woodlands families."
    },
    {
      question: "Can you remove pine needles and forest debris from carpets?",
      answer: "Absolutely! Living in The Woodlands means beautiful forest canopy but also pine needles, acorns, and tree debris tracked inside. Our TRUCK POWERED equipment provides deep extraction that regular vacuums can't match. We've cleaned hundreds of Woodlands forest homes - we know this challenge well."
    },
    {
      question: "Is your cleaning truly chemical-free?",
      answer: "Yes - completely chemical-free! Our proprietary 'Super Water' technology (altered molecular restructured water) cleans without ANY harsh chemicals or soaps. This aligns with The Woodlands' environmental values and is safe for kids, pets, and your forest environment. No toxic runoff into Woodlands waterways. Safe enough to drink (we've proven it on TV)."
    },
    {
      question: "Do you serve all Woodlands villages?",
      answer: "Yes! All villages: Grogan's Mill, Panther Creek, Cochran's Crossing, Indian Springs, Alden Bridge, Sterling Ridge, College Park, Creekside Park, Harper's Landing, Research Forest, The Woodlands Hills, and all areas. We also serve Shenandoah, Oak Ridge North, Magnolia, and surrounding Montgomery County."
    },
    {
      question: "Can you handle natural stone in luxury Woodlands homes?",
      answer: "Yes - we're experts! Many Sterling Ridge, Alden Bridge, and upscale Woodlands homes have marble, travertine, or granite. We offer professional stone cleaning, restoration, honing, polishing, and sealing with our patented 6-step process. Free assessment for luxury homes. Protect your significant investment."
    },
    {
      question: "Do you clean corporate offices in The Woodlands?",
      answer: "Yes! We serve Woodlands businesses including corporate headquarters (ExxonMobil campus area), office buildings, medical facilities, and retail spaces. After-hours scheduling available to minimize business disruption. Experience with professional Woodlands corporate standards."
    },
    {
      question: "How long do carpets take to dry in The Woodlands humidity?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in The Woodlands' forest humidity, carpets typically dry in 4-6 hours (vs. 24+ hours with weaker equipment). The superior suction makes a huge difference in humid conditions. Walk on carpets immediately with protective covers."
    },
    {
      question: "Do you offer same-day service in The Woodlands?",
      answer: "Yes! Same-day service is often available. Call by 1 PM for best same-day availability (based on our schedule and the 55-minute drive). We're flexible and work around Woodlands families' busy schedules. Weekend appointments available too."
    },
    {
      question: "Can you help with air quality issues from tree pollen?",
      answer: "Absolutely! The Woodlands' beautiful trees create significant pollen. We offer air duct cleaning that removes accumulated tree pollen, allergens, and debris from your HVAC system. Combined with carpet and upholstery cleaning, this significantly improves indoor air quality. Recommended every 2-3 years for Woodlands forest homes."
    },
    {
      question: "Do you handle water damage emergencies in The Woodlands?",
      answer: "Yes - 24/7! Our emergency line: (713) 730-2782. We respond to The Woodlands water emergencies (burst pipes, storm damage, tree damage to roofs, appliance leaks) with 55-minute average response. Available holidays and weekends. Professional water extraction, structural drying, and mold prevention (critical in Woodlands humidity)."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for The Woodlands Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - The Woodlands",
            "description": "The Woodlands carpet, tile, and upholstery cleaning service",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "The Woodlands",
              "addressRegion": "TX",
              "postalCode": "77380",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "The Woodlands",
              "sameAs": "https://en.wikipedia.org/wiki/The_Woodlands,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "165"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-emerald-700 via-green-700 to-teal-800 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-green-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <TreePine className="w-4 h-4" />
              <span>THE WOODLANDS SPECIALISTS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              The Woodlands&apos; Premier<br />
              <span className="block text-green-300">Carpet & Floor Cleaning Service</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Trusted by 165+ Woodlands Families - Professional Service Worth the Drive
            </p>

            {/* Woodlands-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Timer className="w-8 h-8 mx-auto mb-2 text-green-300" />
                <div className="text-2xl font-bold">55 min</div>
                <div className="text-xs text-green-100">Avg Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-green-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-green-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-green-300" />
                <div className="text-2xl font-bold">165+</div>
                <div className="text-xs text-green-100">Woodlands Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Leaf className="w-8 h-8 mx-auto mb-2 text-green-300" />
                <div className="text-2xl font-bold">Eco-Friendly</div>
                <div className="text-xs text-green-100">Chemical-Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <TreePine className="w-8 h-8 mx-auto mb-2 text-green-300" />
                <div className="text-2xl font-bold">All</div>
                <div className="text-xs text-green-100">Villages</div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-green-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-300 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-green-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Chemical-Free Safe for Families & Nature</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Professional TRUCK POWERED Equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span>Worth the Drive - Quality You Expect</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY THE WOODLANDS CHOOSES DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              <span>TRUSTED BY 165+ WOODLANDS FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why The Woodlands
              <span className="block text-green-700">Trusts Us with Their Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The Woodlands isn&apos;t just another Houston suburb - it&apos;s one of America&apos;s premier master-planned communities. Your home is a significant investment in a world-class community.
            </p>
          </div>

          {/* Understanding The Woodlands */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-green-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center flex-shrink-0">
                <TreePine className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">We Understand The Woodlands</h3>
                <p className="text-gray-700 text-lg">
                  The Woodlands was intentionally designed to preserve the natural forest canopy, create a nature-oriented lifestyle, and maintain the highest standards of living. We understand what makes The Woodlands special.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Unique Woodlands Characteristics:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Forest canopy preservation - nature all around</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Pine needles and tree debris tracked inside</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Wooded environment affects homes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">High humidity from trees and waterways</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-3">35 Years Serving The Woodlands:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">How forest debris affects carpets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Village layouts and best routes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Community standards and expectations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Your pride in living in The Woodlands</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 55-Minute Response - Honest Positioning */}
          <div className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-2xl p-10 text-white mb-12 shadow-xl">
            <div className="text-center mb-8">
              <Timer className="w-16 h-16 mx-auto mb-4 text-green-300" />
              <h3 className="text-3xl font-bold mb-4">55-Minute Response Time - Why It&apos;s Worth It</h3>
              <p className="text-xl text-green-100 max-w-3xl mx-auto">
                Here&apos;s the honest truth: We&apos;re 55 minutes from The Woodlands because we&apos;re based south in the Houston area. But here&apos;s why The Woodlands families choose us anyway:
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
                <h4 className="text-2xl font-bold mb-4 text-green-300">What You GET for 55 Minutes:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>TRUCK POWERED equipment (not portable consumer machines)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Professional-grade results (10x more powerful than competitors)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Chemical-free Super Water technology (unique to us)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>35+ years expertise (not a new company)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                    <span>Guaranteed quality (worth the wait)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
                <h4 className="text-2xl font-bold mb-4 text-red-300">What You DON&apos;T Get:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-0.5" />
                    <span>Portable &quot;good enough&quot; equipment just because we&apos;re closer</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-0.5" />
                    <span>Harsh chemicals because it&apos;s faster</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-0.5" />
                    <span>Rushed service to get to the next job</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-0.5" />
                    <span>Inexperienced technicians</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-0.5" />
                    <span>Compromise on quality</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-2xl font-bold text-green-300">
                &quot;The quality is worth the drive.&quot; - Woodlands families
              </p>
              <p className="text-lg text-green-100 mt-4">
                Many local companies use portable equipment and harsh chemicals. We bring industrial TRUCK POWERED equipment and chemical-free cleaning - that&apos;s why 165+ Woodlands families choose us.
              </p>
            </div>
          </div>

          {/* Additional Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Chemical-Free Environmental Values */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-200">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Chemical-Free = Woodlands Values</h3>
              <p className="text-gray-600 mb-4">
                The Woodlands was built to preserve nature - you care about environmental responsibility. Our chemical-free Super Water technology means no harsh chemicals dumped into Woodlands environment, safe for kids and pets, and eco-friendly cleaning that matches Woodlands values.
              </p>
              <p className="text-green-700 font-semibold">
                The Woodlands chose to preserve 28% forest canopy. We choose chemical-free cleaning. Shared values.
              </p>
            </div>

            {/* Premium Homes */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-200">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Homes Deserve Premium Service</h3>
              <p className="text-gray-600 mb-4">
                The Woodlands homes are valuable investments - from high six figures to millions. Your investment deserves professional TRUCK POWERED equipment, expert technicians, specialized knowledge for natural stone and fine rugs, and quality results that restore like-new appearance.
              </p>
              <p className="text-green-700 font-semibold">
                We treat Woodlands homes with the care they deserve.
              </p>
            </div>

            {/* Corporate & Residential */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-green-200">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Corporate Headquarters Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Major companies in The Woodlands including ExxonMobil North American headquarters, Huntsman Corporation, and others trust us for corporate office cleaning. We serve both residential homes and corporate offices with the same professional standards.
              </p>
              <p className="text-green-700 font-semibold">
                Professional service for both Woodlands lifestyles.
              </p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-700 border-2 border-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: WOODLANDS VILLAGES WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE WOODLANDS COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-green-700">Woodlands Village</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From the original Grogan&apos;s Mill to the newest Creekside Park - we serve all Woodlands villages and neighborhoods
            </p>
          </div>

          {/* Villages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

            {/* Grogan's Mill */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Grogan&apos;s Mill</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Original village (1974), mature forest canopy, mix of original and updated homes near The Woodlands Mall
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Panther Creek */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Panther Creek</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Family-oriented village, great schools, parks and pools, mix of home styles
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cochran's Crossing */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border-2 border-green-300 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-bold mb-2">POPULAR</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Cochran&apos;s Crossing</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Active lifestyle village, excellent schools, shopping and dining nearby
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Indian Springs */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Indian Springs</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Diverse housing village, family-friendly, good schools, established community
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Alden Bridge */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border-2 border-green-300 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-bold mb-2">POPULAR</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Alden Bridge</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Newer village with beautiful homes, great amenities including lazy river pool
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>50-55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sterling Ridge */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Sterling Ridge</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Upscale village, luxury homes, premium finishes, wooded lots, golf course access
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* College Park */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">College Park</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Newer village, modern homes, young families, contemporary designs
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55-60 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Creekside Park */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Creekside Park</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Newest village, brand new homes, latest amenities, expanding rapidly
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55-60 min response</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Villages */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Harper&apos;s Landing</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Smaller cozy community, mix of home styles, family-oriented
                  </p>
                  <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <Timer className="w-4 h-4" />
                    <span>55 min response</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Other Areas */}
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-8 border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Woodlands Areas</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Building2 className="w-10 h-10 text-green-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">The Woodlands Hills</h4>
                <p className="text-sm text-gray-600">West of I-45, luxury estate homes (60 min)</p>
              </div>
              <div className="text-center">
                <Building2 className="w-10 h-10 text-green-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Town Center Area</h4>
                <p className="text-sm text-gray-600">High-rise living, condos near Market Street (50-55 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-green-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Research Forest</h4>
                <p className="text-sm text-gray-600">Central location, convenient (50-55 min)</p>
              </div>
            </div>
          </div>

          {/* Surrounding Areas */}
          <div className="text-center bg-green-50 rounded-xl p-8 border border-green-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Surrounding Montgomery County Areas We Serve:</h3>
            <div className="flex flex-wrap justify-center gap-4 text-gray-700">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-700" /> Shenandoah</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-700" /> Oak Ridge North</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-700" /> Magnolia</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-700" /> Conroe</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-700" /> Spring</span>
            </div>
            <p className="mt-4 text-gray-600">
              <strong>Don&apos;t see your village?</strong> We serve ALL of The Woodlands and surrounding areas!
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: ZIP CODES WE SERVE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Navigation className="w-4 h-4" />
              <span>COMPLETE ZIP CODE COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Woodlands
              <span className="block text-green-700">ZIP Codes We Serve</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional carpet and floor cleaning for all Woodlands ZIP codes
            </p>
          </div>

          {/* ZIP Codes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* 77380 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77380</h3>
                  <p className="text-sm text-green-700 font-semibold">Central Woodlands</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Grogan&apos;s Mill
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Panther Creek
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Cochran&apos;s Crossing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Research Forest
                </li>
              </ul>
            </div>

            {/* 77381 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77381</h3>
                  <p className="text-sm text-green-700 font-semibold">Southwest Woodlands</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Indian Springs
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Alden Bridge
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Sterling Ridge
                </li>
              </ul>
            </div>

            {/* 77382 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77382</h3>
                  <p className="text-sm text-green-700 font-semibold">North Woodlands</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Creekside Park
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  College Park
                </li>
              </ul>
            </div>

            {/* 77384 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77384</h3>
                  <p className="text-sm text-green-700 font-semibold">Town Center Area</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Market Street area
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Waterway condos
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  High-rise residential
                </li>
              </ul>
            </div>

            {/* 77385 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77385</h3>
                  <p className="text-sm text-green-700 font-semibold">East Woodlands</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Harper&apos;s Landing
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Eastern villages
                </li>
              </ul>
            </div>

            {/* 77389 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">77389</h3>
                  <p className="text-sm text-green-700 font-semibold">Woodlands Hills</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Luxury estates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  Large lots
                </li>
              </ul>
            </div>

          </div>

          <div className="mt-12 text-center bg-green-100 rounded-xl p-6">
            <p className="text-gray-800">
              <strong>Can&apos;t find your ZIP code?</strong> We serve ALL of The Woodlands and surrounding Montgomery County areas. Call us: <a href="tel:7137302782" className="text-green-700 font-bold hover:underline">(713) 730-2782</a>
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: SERVICES FOR THE WOODLANDS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE CLEANING SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Cleaning Services
              <span className="block text-green-700">for The Woodlands</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              TRUCK POWERED equipment and chemical-free cleaning for every Woodlands home and business
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Residential Carpet */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Residential Carpet Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Deep clean Woodlands carpets to remove pine needles, forest debris, tree pollen, and allergens. TRUCK POWERED extraction removes what regular vacuums can&apos;t.
              </p>
              <Link href="/services/carpet-cleaning" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Commercial Carpet */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Commercial Carpet Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Professional cleaning for Woodlands corporate offices (ExxonMobil campus, business parks), medical facilities, retail spaces. After-hours scheduling available.
              </p>
              <Link href="/services/commercial-cleaning" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Tile & Grout */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tile & Grout Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Remove years of buildup from tile floors and grout lines. Common in Woodlands entryways dealing with outdoor debris. Sealing available to protect against forest dirt.
              </p>
              <Link href="/services/tile-grout" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Upholstery */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Sofa className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upholstery Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Clean sofas, chairs, and fabric furniture. Important in Woodlands homes with dogs (dog-friendly community) and forest allergens. Chemical-free safe for families.
              </p>
              <Link href="/services/upholstery-cleaning" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pet Stain & Odor */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pet Stain & Odor Removal</h3>
              <p className="text-gray-600 mb-4">
                The Woodlands is extremely dog-friendly! We remove pet accidents, odors, and stains with chemical-free enzyme treatments. Safe for pets and forest environment.
              </p>
              <Link href="/services/pet-stain-removal" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Water Damage */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Damage Restoration</h3>
              <p className="text-gray-600 mb-4">
                24/7 emergency response for burst pipes, storm damage, tree damage to roofs, flooding. Professional extraction and drying critical in Woodlands humidity to prevent mold.
              </p>
              <Link href="/services/water-damage-restoration" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Air Duct */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Air Duct Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Critical for Woodlands homes! Remove accumulated tree pollen, forest allergens, and debris from HVAC systems. Improves air quality - recommended every 2-3 years in forest areas.
              </p>
              <Link href="/services/air-duct" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Area Rugs */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Package className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Area Rug Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Specialty cleaning for fine Oriental, Persian, and wool rugs common in upscale Woodlands homes (Sterling Ridge, Alden Bridge). Free pickup and delivery available.
              </p>
              <Link href="/services/area-rug-cleaning" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Natural Stone */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-green-700 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Natural Stone Cleaning</h3>
              <p className="text-gray-600 mb-4">
                Expert marble, travertine, and granite cleaning for luxury Woodlands homes. Patented 6-step process: cleaning, honing, polishing, sealing. Protect your significant investment.
              </p>
              <Link href="/services/natural-stone-cleaning" className="text-green-700 font-semibold hover:underline inline-flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition-colors shadow-lg"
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
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>WOODLANDS-SPECIFIC CHALLENGES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Problems We Solve
              <span className="block text-green-700">in The Woodlands</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Living in a forest environment creates unique cleaning challenges - we&apos;ve solved them for 165+ Woodlands families
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Forest Debris */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TreePine className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Forest Debris Tracked Inside</h3>
                  <p className="text-gray-600 mb-4">
                    Pine needles, acorns, tree bark, leaves constantly tracked onto carpets. Beautiful forest canopy means constant debris.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ Our TRUCK POWERED equipment extracts deep debris that regular vacuums can&apos;t reach
                  </p>
                </div>
              </div>
            </div>

            {/* Tree Pollen */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Wind className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Tree Pollen & Allergens</h3>
                  <p className="text-gray-600 mb-4">
                    Significant tree pollen accumulation in carpets, upholstery, and air ducts. Family members with allergies suffer.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ Deep cleaning removes allergens + air duct cleaning for complete indoor air quality improvement
                  </p>
                </div>
              </div>
            </div>

            {/* Humidity */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CloudRain className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Forest Humidity Issues</h3>
                  <p className="text-gray-600 mb-4">
                    Trees and waterways create high humidity. Carpets stay wet longer after cleaning, risking mold and mildew growth.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ TRUCK POWERED extraction removes 10x more moisture - carpets dry in 4-6 hours even in humidity
                  </p>
                </div>
              </div>
            </div>

            {/* Luxury Home Finishes */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Home Finishes</h3>
                  <p className="text-gray-600 mb-4">
                    Sterling Ridge and upscale Woodlands homes have marble, travertine, granite - requiring specialized expert care.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ Certified natural stone cleaning with patented 6-step restoration process
                  </p>
                </div>
              </div>
            </div>

            {/* Corporate Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Corporate Office Standards</h3>
                  <p className="text-gray-600 mb-4">
                    ExxonMobil headquarters and major corporate campuses require professional-grade cleaning and minimal disruption.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ After-hours scheduling + corporate-quality service meets Woodlands business expectations
                  </p>
                </div>
              </div>
            </div>

            {/* New Construction */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">New Development Construction Dust</h3>
                  <p className="text-gray-600 mb-4">
                    Creekside Park and College Park have ongoing construction - fine dust settles on carpets and throughout homes.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ Post-construction deep cleaning removes embedded construction particles
                  </p>
                </div>
              </div>
            </div>

            {/* Dog-Friendly */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <PawPrint className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Dog-Friendly Community</h3>
                  <p className="text-gray-600 mb-4">
                    The Woodlands loves dogs! Pet accidents, muddy paws from forest walks, and pet odors are common challenges.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ Chemical-free pet stain/odor removal safe for pets and families
                  </p>
                </div>
              </div>
            </div>

            {/* Storm Damage */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-l-4 border-green-700">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CloudRain className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Storm & Tree Damage</h3>
                  <p className="text-gray-600 mb-4">
                    Severe weather can cause trees to damage roofs leading to water intrusion. Requires fast emergency response.
                  </p>
                  <p className="text-green-700 font-semibold">
                    ✓ 24/7 emergency water extraction and structural drying prevents mold in humid climate
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-16 text-center bg-green-700 text-white rounded-2xl p-10">
            <h3 className="text-2xl font-bold mb-4">Recognize These Woodlands Challenges?</h3>
            <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
              We&apos;ve been solving these exact problems for Woodlands families for 35+ years. Let us help you too.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call Now: (713) 730-2782
            </a>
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
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" />
              <span>REAL WOODLANDS REVIEWS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Woodlands
              <span className="block text-green-700">Families Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              165+ satisfied customers across all Woodlands villages
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Testimonial 1 - Worth the Drive */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;I was hesitant about the 55-minute drive time, but I&apos;m so glad I went with Dirt Free! The quality difference is night and day. Their truck-mounted equipment is SO much more powerful than the local guy we used to use. Our carpets have never looked this good. Worth every penny.&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">Jennifer M.</p>
                <p className="text-sm text-green-700">Alden Bridge</p>
              </div>
            </div>

            {/* Testimonial 2 - Sterling Ridge Luxury */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;Our Sterling Ridge home has expensive marble floors throughout. Other companies wouldn&apos;t touch them or wanted crazy prices. Dirt Free restored them beautifully - they look brand new again! Professional service that understands luxury homes.&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">Robert & Michelle K.</p>
                <p className="text-sm text-green-700">Sterling Ridge</p>
              </div>
            </div>

            {/* Testimonial 3 - Chemical-Free */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;We moved to The Woodlands for the nature and environmental values. I love that Dirt Free uses NO harsh chemicals - just their Super Water technology. Safe for our kids, our dog, and matches our values. Plus our carpets dried in just a few hours!&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">Amanda S.</p>
                <p className="text-sm text-green-700">Cochran&apos;s Crossing</p>
              </div>
            </div>

            {/* Testimonial 4 - Pine Needles */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;Living surrounded by pine trees is beautiful but pine needles are EVERYWHERE. Regular vacuuming wasn&apos;t cutting it. Dirt Free&apos;s deep extraction pulled out pine needles embedded deep in the carpet fibers. Huge improvement!&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">David L.</p>
                <p className="text-sm text-green-700">Panther Creek</p>
              </div>
            </div>

            {/* Testimonial 5 - Water Emergency */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;Water heater burst while we were at work - came home to a disaster. Called Dirt Free and they had someone here within an hour. Professional emergency response, powerful water extraction, got everything dried fast. Saved us from major mold issues!&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">Lisa & Tom H.</p>
                <p className="text-sm text-green-700">Grogan&apos;s Mill</p>
              </div>
            </div>

            {/* Testimonial 6 - Air Quality */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border border-green-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">
                &quot;My daughter has terrible allergies, especially during pollen season. We had Dirt Free clean our air ducts and carpets. The difference in our indoor air quality is amazing. She&apos;s breathing so much better now. Highly recommend for allergy sufferers!&quot;
              </p>
              <div className="border-t border-green-200 pt-4">
                <p className="font-bold text-gray-900">Patricia R.</p>
                <p className="text-sm text-green-700">Indian Springs</p>
              </div>
            </div>

          </div>

          <div className="mt-16 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition-colors shadow-lg"
            >
              Read More Reviews
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME DETAIL
          ============================================ */}
      <section className="py-20 bg-gradient-to-br from-green-700 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <Timer className="w-16 h-16 mx-auto mb-6 text-green-300" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Response Time Detail
              <span className="block text-green-300">for The Woodlands</span>
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Understanding our 55-minute response time and why quality beats proximity
            </p>
          </div>

          {/* Response Time by Village */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-10 mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">Average Response Times by Village</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">Grogan&apos;s Mill / Research Forest</h4>
                <p className="text-green-300 text-2xl font-bold">50-55 min</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">Panther Creek / Cochran&apos;s Crossing</h4>
                <p className="text-green-300 text-2xl font-bold">55 min</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">Indian Springs / Alden Bridge</h4>
                <p className="text-green-300 text-2xl font-bold">50-55 min</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">Sterling Ridge / Town Center</h4>
                <p className="text-green-300 text-2xl font-bold">50-55 min</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">Creekside Park / College Park</h4>
                <p className="text-green-300 text-2xl font-bold">55-60 min</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="font-bold mb-2">The Woodlands Hills</h4>
                <p className="text-green-300 text-2xl font-bold">60 min</p>
              </div>
            </div>
          </div>

          {/* Equipment Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-green-300">What We Bring (55 Minutes):</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">TRUCK POWERED Equipment</p>
                    <p className="text-green-100 text-sm">10x more powerful than portable machines</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Chemical-Free Super Water</p>
                    <p className="text-green-100 text-sm">Proprietary technology nobody else has</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">35+ Years Experience</p>
                    <p className="text-green-100 text-sm">Not a new startup company</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Quality Guarantee</p>
                    <p className="text-green-100 text-sm">Satisfaction guaranteed or we re-clean free</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-red-300">Local Competitors (Faster but...):</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Portable Equipment</p>
                    <p className="text-green-100 text-sm">Consumer-grade machines, fraction of our power</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Harsh Chemicals</p>
                    <p className="text-green-100 text-sm">Fast but not eco-friendly, not Woodlands values</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">Less Experience</p>
                    <p className="text-green-100 text-sm">May not understand luxury finishes or forest challenges</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold">&quot;Good Enough&quot; Results</p>
                    <p className="text-green-100 text-sm">Not the premium quality Woodlands homes deserve</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Scheduling Flexibility */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Flexible Scheduling for Woodlands Lifestyles</h3>
            <p className="text-lg text-green-100 mb-6 max-w-2xl mx-auto">
              We know 55 minutes requires planning. We offer same-day appointments (call by 1 PM), weekend availability, and flexible scheduling around your busy Woodlands lifestyle.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-300" />
                Same-Day Available
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-300" />
                Weekend Appointments
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-300" />
                Flexible Time Windows
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-300" />
                24/7 Emergency Service
              </span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-2xl font-bold text-green-300 mb-4">
              Why Woodlands Families Choose Quality Over Proximity
            </p>
            <p className="text-lg text-green-100 max-w-3xl mx-auto">
              &quot;We&apos;d rather wait 55 minutes for professional TRUCK POWERED equipment and chemical-free cleaning than settle for &apos;good enough&apos; portable machines just because they&apos;re closer. Our Woodlands home deserves the best.&quot; - Woodlands customers
            </p>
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
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT WOODLANDS PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pricing for
              <span className="block text-green-700">The Woodlands</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No travel surcharge - same pricing as Houston-area customers
            </p>
          </div>

          {/* NO TRAVEL SURCHARGE Banner */}
          <div className="bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-2xl p-8 text-center mb-12 shadow-xl">
            <BadgeCheck className="w-16 h-16 mx-auto mb-4 text-green-300" />
            <h3 className="text-3xl font-bold mb-3">NO Travel Surcharge for The Woodlands!</h3>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Despite the 55-minute drive, we charge THE SAME RATES as Houston-area customers. No hidden fees, no travel charges, no distance surcharges.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">

            {/* Residential Carpet */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border-2 border-green-200">
              <Home className="w-12 h-12 text-green-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Residential Carpet</h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-green-700 mb-2">$99</div>
                <div className="text-gray-600">for 3 rooms</div>
                <div className="text-sm text-gray-500">(up to 300 sq ft)</div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  TRUCK POWERED equipment
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Chemical-free Super Water
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  No travel surcharge
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Same-day available
                </li>
              </ul>
              <p className="text-xs text-gray-500">
                Typical Woodlands home (2,500-3,500 sq ft): $250-$400
              </p>
            </div>

            {/* Tile & Grout */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border-2 border-green-200">
              <Droplets className="w-12 h-12 text-green-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tile & Grout</h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-green-700 mb-2">$0.65</div>
                <div className="text-gray-600">per sq ft</div>
                <div className="text-sm text-gray-500">(100 sq ft min)</div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Deep grout cleaning
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Sealing available
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Forest debris removal
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  No travel surcharge
                </li>
              </ul>
              <p className="text-xs text-gray-500">
                Woodlands entryway (150 sq ft): $100
              </p>
            </div>

            {/* Upholstery */}
            <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-8 shadow-lg border-2 border-green-200">
              <Sofa className="w-12 h-12 text-green-700 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Upholstery</h3>
              <div className="mb-6">
                <div className="text-4xl font-bold text-green-700 mb-2">$75+</div>
                <div className="text-gray-600">per piece</div>
                <div className="text-sm text-gray-500">(varies by size)</div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Sofa: $125-$175
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Loveseat: $95-$125
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  Chair: $75-$95
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  No travel surcharge
                </li>
              </ul>
              <p className="text-xs text-gray-500">
                Chemical-free, pet & family safe
              </p>
            </div>

          </div>

          {/* Additional Services */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Woodlands Services</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <Wind className="w-8 h-8 text-green-700" />
                    <h4 className="font-bold text-gray-900">Air Duct Cleaning</h4>
                  </div>
                  <span className="text-green-700 font-bold">$350-$550</span>
                </div>
                <p className="text-sm text-gray-600">Full HVAC system cleaning. Critical for Woodlands tree pollen/allergens. Typical home: $400</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-green-700" />
                    <h4 className="font-bold text-gray-900">Natural Stone</h4>
                  </div>
                  <span className="text-green-700 font-bold">Free Assessment</span>
                </div>
                <p className="text-sm text-gray-600">Marble, travertine, granite cleaning & restoration. Common in Sterling Ridge luxury homes. Custom quote based on condition.</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <PawPrint className="w-8 h-8 text-green-700" />
                    <h4 className="font-bold text-gray-900">Pet Stain & Odor</h4>
                  </div>
                  <span className="text-green-700 font-bold">$35-$75</span>
                </div>
                <p className="text-sm text-gray-600">Per spot treatment. Dog-friendly Woodlands! Chemical-free enzyme treatment for permanent removal.</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <CloudRain className="w-8 h-8 text-green-700" />
                    <h4 className="font-bold text-gray-900">Water Damage Emergency</h4>
                  </div>
                  <span className="text-green-700 font-bold">24/7 Response</span>
                </div>
                <p className="text-sm text-gray-600">Emergency water extraction & drying. 55-min average response. Pricing based on extent of damage. Call immediately!</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call for Free Quote: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-700 border-2 border-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Quote Online
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: FAQ
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>WOODLANDS FAQS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked
              <span className="block text-green-700">Questions</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything Woodlands families ask about our service
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-green-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-green-50 transition-colors"
                >
                  <span className="font-bold text-gray-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-green-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-green-700 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-green-100 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Still Have Questions?</h3>
            <p className="text-gray-700 mb-6">
              Call us directly - we love talking to Woodlands families about their specific needs!
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-800 transition-colors"
            >
              <Phone className="w-5 h-5" />
              (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY WOODLANDS TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Shield className="w-4 h-4" />
              <span>TRUSTED BY 165+ FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why The Woodlands
              <span className="block text-green-700">Trusts Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional service matching Woodlands standards
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

            {/* 165+ Customers */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-green-700 mb-2">165+</div>
              <h3 className="font-bold text-gray-900 mb-2">Woodlands Customers</h3>
              <p className="text-sm text-gray-600">
                Families across every village trust us with their homes
              </p>
            </div>

            {/* 35+ Years */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-green-700 mb-2">35+</div>
              <h3 className="font-bold text-gray-900 mb-2">Years Experience</h3>
              <p className="text-sm text-gray-600">
                Since 1990 - not a startup or fly-by-night operation
              </p>
            </div>

            {/* 4.9 Rating */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-white fill-white" />
              </div>
              <div className="text-4xl font-bold text-green-700 mb-2">4.9</div>
              <h3 className="font-bold text-gray-900 mb-2">Star Rating</h3>
              <p className="text-sm text-gray-600">
                Consistently high ratings from Woodlands customers
              </p>
            </div>

            {/* Chemical-Free */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-green-700 mb-2">100%</div>
              <h3 className="font-bold text-gray-900 mb-2">Chemical-Free</h3>
              <p className="text-sm text-gray-600">
                Aligns with Woodlands environmental values
              </p>
            </div>

          </div>

          {/* Key Differentiators */}
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-10 border-2 border-green-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">What Sets Us Apart for The Woodlands</h3>
            <div className="grid md:grid-cols-2 gap-8">

              {/* Left Column */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">TRUCK POWERED Equipment</h4>
                    <p className="text-sm text-gray-600">10x more powerful than portable machines local competitors use. This is THE key difference.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Chemical-Free Technology</h4>
                    <p className="text-sm text-gray-600">Proprietary Super Water (altered molecular restructured water) - nobody else has this. Safe for Woodlands forest environment.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <TreePine className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Woodlands Expertise</h4>
                    <p className="text-sm text-gray-600">We understand forest debris, pine needles, tree pollen, humidity challenges unique to Woodlands living.</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Luxury Home Experience</h4>
                    <p className="text-sm text-gray-600">Natural stone cleaning expertise for Sterling Ridge marble. Fine rug handling. Premium home standards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Corporate & Residential</h4>
                    <p className="text-sm text-gray-600">We serve both Woodlands homes AND corporate offices (ExxonMobil campus area). Professional standards for both.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-700 rounded-lg flex items-center justify-center">
                    <BadgeCheck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">No Travel Surcharge</h4>
                    <p className="text-sm text-gray-600">Despite 55-minute drive, same pricing as Houston. We don&apos;t penalize Woodlands for distance.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Quote CTA */}
          <div className="bg-gradient-to-br from-green-700 to-emerald-800 text-white rounded-2xl p-10 text-center shadow-xl">
            <h3 className="text-3xl font-bold mb-4">Ready to Experience the Difference?</h3>
            <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
              Join 165+ Woodlands families who chose professional TRUCK POWERED quality over &quot;good enough&quot; portable machines
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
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
          SECTION 12: FINAL CTA
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Main CTA Box */}
          <div className="bg-white rounded-2xl shadow-2xl border-2 border-green-200 overflow-hidden mb-12">
            <div className="grid lg:grid-cols-2">

              {/* Left Side - Contact */}
              <div className="p-10 bg-gradient-to-br from-green-700 to-emerald-800 text-white">
                <h2 className="text-3xl font-bold mb-6">
                  Ready to Book Your<br />
                  Woodlands Cleaning?
                </h2>
                <p className="text-lg text-green-100 mb-8">
                  Same-day appointments often available. Call by 1 PM for best same-day availability.
                </p>

                {/* Contact Methods */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold mb-3 text-green-300">📞 Call or Text:</h3>
                    <a
                      href="tel:7137302782"
                      className="inline-flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-lg font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
                    >
                      <Phone className="w-5 h-5" />
                      (713) 730-2782
                    </a>
                    <p className="text-sm text-green-200 mt-2">Available 7 days/week (24/7 for emergencies)</p>
                  </div>

                  <div>
                    <h3 className="font-bold mb-3 text-green-300">💬 Text Message:</h3>
                    <a
                      href="sms:7137302782"
                      className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <MessageSquare className="w-5 h-5" />
                      Text (713) 730-2782
                    </a>
                    <p className="text-sm text-green-200 mt-2">Send photos of your cleaning needs</p>
                  </div>

                  <div>
                    <h3 className="font-bold mb-3 text-green-300">✉️ Email Quote:</h3>
                    <a
                      href="mailto:dirtfreecarpet@ymail.com"
                      className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      dirtfreecarpet@ymail.com
                    </a>
                  </div>

                  <div>
                    <h3 className="font-bold mb-3 text-green-300">📝 Online Quote:</h3>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                      Request Free Quote
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Side - Services & Coverage */}
              <div className="p-10 bg-gradient-to-br from-white to-green-50">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Services We Provide:</h3>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Carpet Cleaning</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Tile & Grout</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Upholstery</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Pet Stain Removal</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Water Damage</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Air Duct Cleaning</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Area Rugs</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Natural Stone</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-700" />
                    <span>Commercial</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">All Woodlands Villages:</h3>
                <div className="text-sm text-gray-600 space-y-1 mb-6">
                  <p>✓ Grogan&apos;s Mill • Panther Creek • Cochran&apos;s Crossing</p>
                  <p>✓ Indian Springs • Alden Bridge • Sterling Ridge</p>
                  <p>✓ College Park • Creekside Park • Harper&apos;s Landing</p>
                  <p>✓ Woodlands Hills • Town Center • Research Forest</p>
                  <p>✓ Plus: Shenandoah, Oak Ridge North, Magnolia, Spring</p>
                </div>

                <div className="bg-green-100 rounded-xl p-4 border border-green-200">
                  <h4 className="font-bold text-gray-900 mb-2">Both Residential & Corporate:</h4>
                  <p className="text-sm text-gray-700">
                    Homes, luxury estates, corporate offices (including ExxonMobil headquarters area), medical facilities, retail spaces. Professional service for all.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Trust Bar */}
          <div className="text-center">
            <div className="inline-flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                55-Min Response Time
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                TRUCK POWERED Equipment
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                Chemical-Free Safe
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                No Travel Surcharge
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                165+ Woodlands Families
              </span>
            </div>

            <p className="mt-8 text-xl font-bold text-gray-900">
              The Woodlands&apos; Choice for Professional Carpet & Floor Cleaning
            </p>
            <p className="text-gray-600 mt-2">
              <span className="text-green-700 font-semibold">&quot;Worth the Drive&quot;</span> - Trusted by 165+ Families Across Every Village
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
