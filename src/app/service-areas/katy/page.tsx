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
  Flame
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function KatyServiceAreaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How are you only 30 minutes from Katy?",
      answer: "We're strategically positioned with direct access to Katy via I-10 and Grand Parkway. 30 minutes is our average - sometimes even faster to central Katy! Old Katy: 25-30 min. Cinco Ranch/Grand Lakes: 30-35 min. This makes us the fastest professional service with TRUCK POWERED equipment available to Katy. That's why 420+ Katy families choose us!"
    },
    {
      question: "Do you really serve all of Katy?",
      answer: "Absolutely! All Katy neighborhoods: Cinco Ranch (all villages), Grand Lakes, Seven Meadows, Cross Creek Ranch, Firethorne, Elyson, Jordan Ranch, Old Katy, WestGreen, Nottingham Country, and everywhere in Katy. We've served 420+ Katy customers across all communities. All Katy ZIP codes: 77494, 77493, 77449, 77450, 77491, 77492."
    },
    {
      question: "Is your cleaning truly safe for Katy ISD kids?",
      answer: "Yes - 100% chemical-free! Our proprietary 'Super Water' technology uses zero harsh chemicals or soaps. Perfect for Katy ISD families with kids and pets. No toxic fumes, no chemical residue, no harsh smells. Kids can play on carpets immediately after cleaning. Safe enough to drink (we've proven it on TV). That's why Katy families love us!"
    },
    {
      question: "Can you really do same-day service in Katy?",
      answer: "Yes! Our 30-minute response time makes same-day service very achievable. Call by 3 PM for best same-day availability (based on our schedule). Often we can accommodate morning calls for afternoon service. This flexibility is unique to Katy because we're so close. Emergency water damage: 30-minute response 24/7!"
    },
    {
      question: "How much does carpet cleaning cost in Katy?",
      answer: "We offer a popular 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room based on size and condition. Average Katy home (2,000-3,000 sq ft): $225-$425 for whole-house carpet cleaning. Free quotes always available. No travel charges to Katy! Call: (713) 730-2782."
    },
    {
      question: "Why do so many Cinco Ranch families use you?",
      answer: "We've served hundreds of Cinco Ranch families! Fast 30-minute response, chemical-free safe for families, professional TRUCK POWERED equipment, fair pricing, and reliable service. Word spreads fast in master-planned communities. When neighbors see great results, they recommend us. Same with Grand Lakes, Seven Meadows, and all Katy communities!"
    },
    {
      question: "Can you remove pet stains from carpets?",
      answer: "Yes - with a guarantee! Many Katy families have dogs (great parks and trails here!). We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate the odor completely, you don't pay. Enzyme treatment breaks down biological matter. Chemical-free process is safe for pets. Pets return to carpet immediately."
    },
    {
      question: "Do you handle new construction cleaning in growing Katy areas?",
      answer: "Absolutely! Cross Creek Ranch, Elyson, and all new Katy developments - we clean post-construction dust daily. Deep clean builder-grade carpets, tile, and entire home before move-in. Remove all construction dust. Experience with all Katy builders. Start your new Katy home fresh and clean!"
    },
    {
      question: "Do you work weekends for busy Katy families?",
      answer: "Yes! We understand Katy families are busy - work, school, kids' activities, commutes to Houston. Saturday service and select Sunday appointments available. Our 30-minute response means flexible scheduling. Morning and afternoon options. We work around your schedule!"
    },
    {
      question: "Can you clean natural stone in upscale Katy homes?",
      answer: "Yes - we're experts! Cinco Ranch, Jordan Ranch, Grand Lakes luxury homes with marble, travertine, or granite - we provide professional stone cleaning, restoration, honing, polishing, and sealing. Patented 6-step process. DFC Seal protection. Free assessment for luxury homes. Protect your significant investment!"
    },
    {
      question: "How long do carpets take to dry in Houston-area humidity?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in Houston-area humidity, carpets typically dry in 4-6 hours (vs. 24+ hours with weaker equipment). The superior suction makes huge difference. Walk on carpets immediately with protective covers. Perfect for busy Katy families who need quick turnaround!"
    },
    {
      question: "Do you handle water damage emergencies in Katy?",
      answer: "Yes - 24/7! Emergency line: (713) 730-2782. We respond to Katy water emergencies (burst pipes, appliance leaks, storm damage) with 30-minute average response. Available holidays and weekends. Professional water extraction and structural drying. Our proximity to Katy means fastest emergency response available!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Katy Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Katy TX",
            "description": "Katy carpet, tile, and upholstery cleaning",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Katy",
              "addressRegion": "TX",
              "postalCode": "77494",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Katy",
              "sameAs": "https://en.wikipedia.org/wiki/Katy,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "420"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Flame className="w-4 h-4" />
              <span>KATY&apos;S MOST POPULAR SERVICE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Katy&apos;s #1 Choice for<br />
              <span className="block text-yellow-300">Carpet & Floor Cleaning</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Trusted by 420+ Katy Families - Fast 30-Minute Response
            </p>

            {/* Katy-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">30 min</div>
                <div className="text-xs text-purple-100">FASTEST Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Same-Day</div>
                <div className="text-xs text-purple-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">420+</div>
                <div className="text-xs text-purple-100">Katy Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <GraduationCap className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Katy ISD</div>
                <div className="text-xs text-purple-100">Trusted</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Heart className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Chemical</div>
                <div className="text-xs text-purple-100">Free</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <PawPrint className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Pet</div>
                <div className="text-xs text-purple-100">Friendly</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Star className="w-8 h-8 mx-auto mb-2 text-yellow-300 fill-yellow-300" />
                <div className="text-2xl font-bold">4.9 Stars</div>
                <div className="text-xs text-purple-100">Rating</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <BadgeCheck className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl font-bold">Nextdoor</div>
                <div className="text-xs text-purple-100">Favorite</div>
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
                className="inline-flex items-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Katy Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-purple-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Katy&apos;s Fastest Response - 30 Minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>420+ Katy Families Served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Chemical-Free Safe for Kids & Pets</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY KATY CHOOSES DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Flame className="w-4 h-4" />
              <span>KATY&apos;S POPULAR CHOICE - 420+ CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Katy Homeowners
              <span className="block text-purple-700">Choose Us Over Everyone Else</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Katy isn&apos;t just growing - it&apos;s thriving. From Cinco Ranch to Grand Lakes, from Seven Meadows to Cross Creek Ranch, Katy families choose to live here for excellent schools, safe neighborhoods, and quality of life.
            </p>
          </div>

          {/* Katy's Trusted Partner */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-purple-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center flex-shrink-0">
                <Home className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Katy&apos;s Trusted Cleaning Partner</h3>
                <p className="text-gray-700 text-lg mb-4">
                  Your home is your family&apos;s foundation, and you expect services that match Katy&apos;s high standards. With 420+ Katy customers and growing, we&apos;re Katy&apos;s most popular cleaning choice.
                </p>
              </div>
            </div>
          </div>

          {/* What Makes Us #1 */}
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Makes Us Katy&apos;s #1 Choice</h3>

          {/* Key Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* 30-Minute Response */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-gray-900" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-2">
                    <Flame className="w-3 h-3" />
                    <span>FASTEST TO KATY</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">30-MINUTE RESPONSE TIME</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">We&apos;re Closer Than You Think:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">From our location to your Katy home in only 30 minutes:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Cinco Ranch:</strong> 30-35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Grand Lakes:</strong> 30 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Katy proper / Old Katy:</strong> 25-30 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Seven Meadows:</strong> 30 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Cross Creek Ranch:</strong> 35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Firethorne:</strong> 30-35 minutes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span><strong>Elyson:</strong> 35 minutes</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why This Matters:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Fastest response in the industry to Katy</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Same-day service easily achievable</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Emergency response when you need it</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Flexible scheduling with quick turnaround</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>We&apos;re practically neighbors</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-purple-700 bg-white rounded-lg p-4">
                No other professional service gets to Katy faster.
              </p>
            </div>

            {/* 420+ Customers */}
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
                  <h4 className="text-2xl font-bold text-gray-900">420+ KATY CUSTOMERS</h4>
                </div>
              </div>

              <p className="text-gray-800 font-bold mb-4 text-lg">Katy&apos;s Most Trusted Service:</p>
              <div className="bg-white rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">More Katy families choose us than any competitor:</p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Cinco Ranch families</strong> by the hundreds</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Grand Lakes</strong> homeowners trust us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Seven Meadows</strong> residents recommend us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Katy ISD families</strong> rely on us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span><strong>Cross Creek Ranch</strong> neighbors choose us</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    <span>Throughout <strong>all of Katy</strong> - we&apos;re the popular choice</span>
                  </li>
                </ul>
              </div>

              <p className="text-gray-800 font-bold mb-3">Why 420+ Katy families can&apos;t be wrong:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Consistent quality results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Fair, transparent pricing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Chemical-free safe cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Professional equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                  <span>Reliable service every time</span>
                </li>
              </ul>

              <p className="text-lg font-bold text-purple-700 bg-white rounded-lg p-4">
                When your Katy neighbors choose us this often, there&apos;s a reason.
              </p>
            </div>

          </div>

          {/* Additional Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

            {/* Katy ISD Family Focused */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">KATY ISD FAMILY FOCUSED</h3>
              <p className="text-gray-600 mb-4">
                We understand Katy&apos;s priority: education. Katy ISD is why many families move here. Chemical-free safe for kids, work around school schedules, fast drying so kids can play immediately.
              </p>
              <p className="text-purple-700 font-semibold">
                From elementary to high school - Katy ISD families trust us.
              </p>
            </div>

            {/* Same-Day Service */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SAME-DAY SERVICE FOR KATY</h3>
              <p className="text-gray-600 mb-4">
                30 Minutes = Maximum Flexibility. Call by 3 PM - often cleaned today. Morning call = afternoon service. Emergency needs = we&apos;re there fast. No waiting days for service.
              </p>
              <p className="text-purple-700 font-semibold">
                That&apos;s the Katy advantage.
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">CHEMICAL-FREE = KATY FAMILY SAFE</h3>
              <p className="text-gray-600 mb-4">
                Super Water technology. Safe for kids, pets, and allergy-friendly. No harsh smells. Environmentally responsible. Katy ISD kids and Katy pets: Safe to play immediately.
              </p>
              <p className="text-purple-700 font-semibold">
                420+ Katy families choose chemical-free.
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED PROFESSIONAL</h3>
              <p className="text-gray-600 mb-4">
                10x more powerful than portable units. Faster drying in Houston humidity. Deeper clean, professional results. Diesel-powered unlimited capacity. Worth every penny.
              </p>
              <p className="text-purple-700 font-semibold">
                Katy homes deserve professional equipment, not shortcuts.
              </p>
            </div>

            {/* Master-Planned Specialist */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">KATY MASTER-PLANNED SPECIALIST</h3>
              <p className="text-gray-600 mb-4">
                Cinco Ranch (one of America&apos;s best), Grand Lakes, Seven Meadows, Cross Creek Ranch, Firethorne, Elyson, Jordan Ranch - we&apos;ve cleaned hundreds of homes in YOUR neighborhood.
              </p>
              <p className="text-purple-700 font-semibold">
                We know Katy communities.
              </p>
            </div>

            {/* Honest Pricing */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">HONEST PRICING FOR KATY FAMILIES</h3>
              <p className="text-gray-600 mb-4">
                Transparent - no hidden fees. Fair rates - quality at reasonable prices. Special offers - 3 rooms for $99. No surprises - honest assessments. Worth the investment.
              </p>
              <p className="text-purple-700 font-semibold">
                Professional service at prices Katy families appreciate.
              </p>
            </div>

          </div>

          {/* Nextdoor Favorite Badge */}
          <div className="mt-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-10 text-white text-center shadow-2xl">
            <BadgeCheck className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">Nextdoor Neighborhood Favorite</h3>
            <p className="text-xl text-green-100 mb-6">
              Verified by your Katy neighbors. Recommended throughout Cinco Ranch, Grand Lakes, and all Katy communities. Real neighbor endorsements.
            </p>
            <p className="text-lg font-bold">
              Your Katy neighbors already trust us.
            </p>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 border-2 border-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Katy Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 3: KATY NEIGHBORHOODS WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE KATY COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-purple-700">Katy Neighborhood</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From historic Old Katy to the newest Elyson villages - we serve all of Katy and surrounding areas
            </p>
          </div>

          {/* Major Master-Planned Communities Header */}
          <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl p-6 mb-8">
            <h3 className="text-2xl font-bold text-center">Major Katy Master-Planned Communities</h3>
          </div>

          {/* Cinco Ranch - MOST POPULAR */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-400 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-gray-900 fill-gray-900" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">Cinco Ranch</h3>
                  <span className="inline-flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    MOST POPULAR
                  </span>
                </div>
                <p className="text-gray-800 font-bold mb-3">One of America&apos;s Best Communities</p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>8,000+ homes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>Multiple villages</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>Award-winning master plan</span>
                    </li>
                  </ul>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>Mix of home styles and prices</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>Excellent amenities</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                      <span>Katy ISD schools</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4 mb-3">
                  <p className="text-gray-800 font-bold mb-2">Why So Popular:</p>
                  <p className="text-gray-700">We&apos;ve served hundreds of Cinco Ranch families! Know every village and neighborhood. Experience with all Cinco home styles. Trusted by your neighbors.</p>
                </div>
                <p className="text-gray-700 mb-2"><strong>Services Popular in Cinco Ranch:</strong> Carpet cleaning (high-traffic family homes), Tile & grout restoration, Pet stain removal, Natural stone care (upscale homes)</p>
                <p className="text-purple-700 font-bold">Response Time: 30-35 minutes</p>
              </div>
            </div>
          </div>

          {/* Other Major Communities Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">

            {/* Grand Lakes */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border-2 border-purple-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Grand Lakes</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐⭐ VERY POPULAR</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Resort-Style Katy Living</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 3,000+ homes, Lazy river and amenities</li>
                    <li>• Beautiful homes, Great Katy ISD schools</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet cleaning, Upholstery, Pet stain removal, Tile & grout</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 30 minutes</p>
                </div>
              </div>
            </div>

            {/* Seven Meadows */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border-2 border-purple-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Seven Meadows</h3>
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-bold">⭐⭐ ESTABLISHED</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Mature Katy Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Established neighborhood (1980s-90s)</li>
                    <li>• Mix of original and updated homes</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet restoration, Tile & grout deep cleaning, Upholstery restoration</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 30 minutes</p>
                </div>
              </div>
            </div>

            {/* Cross Creek Ranch */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border border-purple-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">Cross Creek Ranch</h3>
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">⭐ RAPID GROWTH</span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-2">Katy&apos;s Fastest Growing</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 3,500+ homes planned, New modern homes</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> New construction cleaning, Builder-grade carpet, Post-construction</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

            {/* Firethorne */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border border-purple-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Firethorne</h3>
                  <p className="text-gray-700 font-semibold mb-2">Family-Focused Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Golf course community, Beautiful homes</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Carpet cleaning, Natural stone, Upholstery</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 30-35 minutes</p>
                </div>
              </div>
            </div>

            {/* Elyson */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border border-purple-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Elyson</h3>
                  <p className="text-gray-700 font-semibold mb-2">Newest Large Development</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• 3,800+ homes planned, Brand new development</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> New home carpet, Post-construction cleaning</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

            {/* Jordan Ranch */}
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 shadow-lg border border-purple-200">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-700 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Jordan Ranch</h3>
                  <p className="text-gray-700 font-semibold mb-2">Premium Katy Community</p>
                  <ul className="space-y-1 text-sm text-gray-600 mb-3">
                    <li>• Luxury homes, Upscale amenities</li>
                  </ul>
                  <p className="text-sm text-gray-700 mb-2"><strong>Popular:</strong> Natural stone restoration, Fine carpet cleaning</p>
                  <p className="text-purple-700 font-bold text-sm">Response: 35 minutes</p>
                </div>
              </div>
            </div>

          </div>

          {/* Other Katy Neighborhoods */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Katy Neighborhoods</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Old Katy / Historic Katy</h4>
                <p className="text-sm text-gray-600">Original Katy community, Charming older homes (25-30 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Katy Proper / Central Katy</h4>
                <p className="text-sm text-gray-600">Established neighborhoods, Mix of home ages (25-30 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Nottingham Country</h4>
                <p className="text-sm text-gray-600">Golf course community, Beautiful homes (30 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">WestGreen</h4>
                <p className="text-sm text-gray-600">Large master plan, Growing community (30-35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Falcon Ranch</h4>
                <p className="text-sm text-gray-600">Newer development, Family homes (30-35 min)</p>
              </div>
              <div className="text-center">
                <MapPin className="w-10 h-10 text-purple-700 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Pine Mill Ranch</h4>
                <p className="text-sm text-gray-600">Established community, Family-oriented (30 min)</p>
              </div>
            </div>
          </div>

          {/* Don't See Your Neighborhood */}
          <div className="text-center bg-purple-100 rounded-xl p-8 border border-purple-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Don&apos;t See Your Katy Neighborhood?</h3>
            <p className="text-gray-700 mb-4">
              We serve <strong>ALL</strong> of Katy and surrounding areas! Fulshear, Richmond/Rosenberg, West Houston, Brookshire - If you live in the Katy area, we service you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:7137302782" className="inline-flex items-center gap-2 bg-purple-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-800 transition-colors">
                <Phone className="w-5 h-5" />
                Call to Confirm: (713) 730-2782
              </a>
              <a href="sms:7137302782" className="inline-flex items-center gap-2 bg-white text-purple-700 border-2 border-purple-700 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors">
                <MessageSquare className="w-5 h-5" />
                Text Your Community
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: KATY ZIP CODES
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>ALL KATY ZIP CODES SERVED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete Katy
              <span className="block text-purple-700">ZIP Code Coverage</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              30-minute response time to every Katy ZIP code - no exceptions
            </p>
          </div>

          {/* Primary Katy ZIP Codes */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Primary Katy ZIP Codes</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {/* 77494 */}
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-yellow-400">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-gray-900" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">77494</h4>
                    <span className="inline-flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      <Flame className="w-3 h-3" />
                      MOST POPULAR
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Cinco Ranch (all villages)</li>
                  <li>• Grand Lakes</li>
                  <li>• Jordan Ranch</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 30-35 minutes</p>
                <p className="text-gray-600 text-sm mt-2">Our #1 Katy ZIP - hundreds of customers!</p>
              </div>

              {/* 77493 */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-purple-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">77493</h4>
                  </div>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Cross Creek Ranch</li>
                  <li>• Elyson</li>
                  <li>• Firethorne</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 30-35 minutes</p>
                <p className="text-gray-600 text-sm mt-2">Growing fast - new construction daily</p>
              </div>

              {/* 77449 */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-purple-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">77449</h4>
                  </div>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Central Katy</li>
                  <li>• Seven Meadows</li>
                  <li>• WestGreen</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 25-30 minutes</p>
                <p className="text-gray-600 text-sm mt-2">Central location - fastest response</p>
              </div>

              {/* 77450 */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-purple-700" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">77450</h4>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Southern Katy</li>
                  <li>• Old Katy</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 25-30 minutes</p>
              </div>

              {/* 77491 */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-purple-700" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">77491</h4>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Eastern Katy</li>
                  <li>• Nottingham Country</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 30 minutes</p>
              </div>

              {/* 77492 */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-purple-700" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">77492</h4>
                </div>
                <p className="text-gray-700 mb-2"><strong>Communities:</strong></p>
                <ul className="text-sm text-gray-600 space-y-1 mb-3">
                  <li>• Katy proper</li>
                  <li>• Historic Katy</li>
                </ul>
                <p className="text-purple-700 font-bold text-sm">Response: 25-30 minutes</p>
              </div>

            </div>
          </div>

          {/* Adjacent Areas */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Adjacent Areas We Also Serve</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">77406</h4>
                <p className="text-sm text-gray-600">Richmond area</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">77407</h4>
                <p className="text-sm text-gray-600">Richmond/Rosenberg</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">77441</h4>
                <p className="text-sm text-gray-600">Fulshear</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <h4 className="font-bold text-gray-900">77084</h4>
                <p className="text-sm text-gray-600">West Houston</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: KATY SERVICES
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE CLEANING SOLUTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Cleaning Services
              <span className="block text-purple-700">For Every Katy Home</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Cinco Ranch to Cross Creek Ranch - comprehensive cleaning for all Katy homes
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Residential Carpet Cleaning */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-400">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-gray-900" />
              </div>
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Flame className="w-3 h-3" />
                <span>MOST POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Residential Carpet Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Katy family homes deserve professional cleaning. High-traffic areas, active kids, Katy ISD schedules. Chemical-free safe for children. TRUCK POWERED deep clean.
              </p>
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="font-bold text-purple-700 text-lg">SPECIAL: 3 Rooms for $99</p>
                <p className="text-sm text-gray-600">(Restrictions apply)</p>
              </div>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Chemical-free safe for Katy families</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Fast 4-6 hour drying time</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Perfect for busy families</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600">
                <strong>Popular in:</strong> Cinco Ranch, Grand Lakes, Seven Meadows, all Katy communities
              </p>
            </div>

            {/* Tile & Grout Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Star className="w-3 h-3 fill-current" />
                <span>VERY POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tile & Grout Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Many Katy homes feature beautiful tile. Kitchen, bathrooms, entryways. Professional restoration brings back original shine. Deep grout cleaning.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Restores grout to original color</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Eliminates embedded dirt</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Sealing available</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600">
                <strong>Popular in:</strong> All Katy homes with tile floors
              </p>
            </div>

            {/* Natural Stone Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Award className="w-3 h-3" />
                <span>PREMIUM</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Natural Stone Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Luxury Katy homes (Cinco Ranch, Jordan Ranch) with marble, travertine, granite. Professional restoration. Honing, polishing, sealing. DFC Seal protection.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Patented 6-step process</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Expert restoration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Free luxury home assessment</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600">
                <strong>Popular in:</strong> Cinco Ranch, Jordan Ranch, Grand Lakes luxury homes
              </p>
            </div>

            {/* Upholstery Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Sofa className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Upholstery Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Katy family living means furniture gets used! Sofas, chairs, sectionals. Chemical-free safe cleaning. Quick drying.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Safe for all fabrics</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Chemical-free process</span>
                </li>
              </ul>
            </div>

            {/* Pet Stain & Odor Removal */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300">
              <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Star className="w-3 h-3 fill-current" />
                <span>VERY POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pet Stain & Odor Removal</h3>
              <p className="text-gray-700 mb-4">
                Katy is dog-friendly (great parks!). We specialize in pet accidents. Guaranteed odor removal or you don&apos;t pay!
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Enzyme treatment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Guaranteed results</span>
                </li>
              </ul>
            </div>

            {/* Water Damage Restoration */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-lg border-2 border-red-300">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-8 h-8 text-white" />
              </div>
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Zap className="w-3 h-3" />
                <span>24/7 EMERGENCY</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Water Damage Restoration</h3>
              <p className="text-gray-700 mb-4">
                Burst pipes, appliance leaks, storm damage. 24/7 emergency response. 30-minute average to Katy!
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-red-600" />
                  <span>30-minute emergency response</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-red-600" />
                  <span>Professional extraction</span>
                </li>
              </ul>
            </div>

            {/* Air Duct Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Air Duct Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Houston-area allergens and humidity. Professional air duct cleaning for healthier Katy homes.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Improves air quality</span>
                </li>
              </ul>
            </div>

            {/* Area Rug Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Package className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Area Rug Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Upscale Katy homes feature beautiful rugs. Oriental, Persian, specialty rugs. Expert care.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Gentle specialized cleaning</span>
                </li>
              </ul>
            </div>

            {/* Commercial Cleaning */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Building2 className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Commercial Cleaning</h3>
              <p className="text-gray-700 mb-4">
                Katy businesses, I-10 corridor, Grand Parkway offices. Professional commercial carpet and floor cleaning.
              </p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-purple-600" />
                  <span>Flexible business hours</span>
                </li>
              </ul>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-xl text-gray-700 mb-6">Ready to experience Katy&apos;s #1 cleaning service?</p>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 border-2 border-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: PROBLEMS WE SOLVE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>KATY-SPECIFIC SOLUTIONS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Katy Home Challenges
              <span className="block text-purple-700">We Solve Every Day</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand Katy living - from growing communities to family life
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Rapid Growth = Construction Everywhere */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Rapid Growth = Construction Everywhere</h3>
              <p className="text-gray-600 mb-4">
                Cross Creek Ranch, Elyson, expanding Cinco Ranch - Katy&apos;s rapid growth means construction dust everywhere. New home buyers need post-construction deep cleaning.
              </p>
              <p className="text-purple-700 font-semibold">
                We clean builder-grade carpets daily in growing Katy areas.
              </p>
            </div>

            {/* High-Traffic Katy ISD Families */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">High-Traffic Katy ISD Families</h3>
              <p className="text-gray-600 mb-4">
                Active kids, sports equipment, backpacks, school projects. Katy ISD families are BUSY. High-traffic areas take beating. Need safe chemical-free cleaning around school schedule.
              </p>
              <p className="text-purple-700 font-semibold">
                We work around Katy ISD calendars - safe for kids same day.
              </p>
            </div>

            {/* Pet-Friendly Katy */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pet-Friendly Katy</h3>
              <p className="text-gray-600 mb-4">
                Great parks and trails mean Katy families love dogs! Muddy paws, accidents happen, pet odors. Need guaranteed pet stain removal. Safe for pets to return immediately.
              </p>
              <p className="text-purple-700 font-semibold">
                Guaranteed pet odor removal - hundreds of Katy pet owners trust us.
              </p>
            </div>

            {/* Master-Planned Community Standards */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Master-Planned Community Standards</h3>
              <p className="text-gray-600 mb-4">
                Cinco Ranch, Grand Lakes, Seven Meadows expect excellence. High standards for home appearance. Professional results matter. Your neighbors will notice quality.
              </p>
              <p className="text-purple-700 font-semibold">
                Professional results that meet Katy&apos;s high community standards.
              </p>
            </div>

            {/* Luxury Home Features */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Luxury Home Features</h3>
              <p className="text-gray-600 mb-4">
                Natural stone entryways, fine area rugs, upscale upholstery. Especially in upscale Cinco Ranch, Jordan Ranch neighborhoods. Expensive materials need expert care.
              </p>
              <p className="text-purple-700 font-semibold">
                Expertise with luxury materials - protecting your investment.
              </p>
            </div>

            {/* Houston-Area Climate */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Houston-Area Climate</h3>
              <p className="text-gray-600 mb-4">
                Humidity, mold concerns, allergens. Houston-area climate is tough on carpets. TRUCK POWERED equipment extracts maximum moisture for fast drying even in humidity.
              </p>
              <p className="text-purple-700 font-semibold">
                4-6 hour drying even in Houston humidity (vs 24+ hours for weak equipment).
              </p>
            </div>

            {/* Commuter Family Life */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Commuter Family Life</h3>
              <p className="text-gray-600 mb-4">
                Many Katy families commute to Houston daily (Energy Corridor, Downtown). Busy weekday schedules. Need weekend and flexible scheduling options. Same-day service when possible.
              </p>
              <p className="text-purple-700 font-semibold">
                Weekend service available - we work around YOUR busy schedule.
              </p>
            </div>

            {/* Diverse Katy Community */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Katy Community</h3>
              <p className="text-gray-600 mb-4">
                Katy&apos;s cultural richness means different flooring types and care needs. Understanding various home styles and preferences. Respectful professional service for all.
              </p>
              <p className="text-purple-700 font-semibold">
                Respectful service for Katy&apos;s wonderfully diverse community.
              </p>
            </div>

            {/* School Year Cycles */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">School Year Cycles</h3>
              <p className="text-gray-600 mb-4">
                Katy ISD calendar drives family schedules. Back-to-school deep cleaning, summer refresh, spring cleaning before STAAR testing. We understand the rhythm of Katy family life.
              </p>
              <p className="text-purple-700 font-semibold">
                Seasonal cleaning timed with Katy ISD family schedules.
              </p>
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
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-purple-700" />
              <span>420+ KATY CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Katy Families
              <span className="block text-purple-700">Are Saying</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real reviews from your Katy neighbors - Cinco Ranch to Cross Creek Ranch
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Cinco Ranch Family */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-400">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-800 mb-6 text-lg leading-relaxed">
                &quot;With 3 kids and 2 dogs in our Cinco Ranch home, our carpets take a beating! Called them at 10 AM - they were here by 10:30! Chemical-free was perfect for our kids. Carpets dry in 4 hours. Now I understand why everyone in Cinco Ranch uses them!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold">SM</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Sarah M.</p>
                  <p className="text-sm text-gray-600">Cinco Ranch - Homeowner 8 years</p>
                </div>
              </div>
            </div>

            {/* Grand Lakes Resident */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-600 fill-purple-600" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;Our Grand Lakes home has a ton of tile. After years of buildup, the grout looked awful. They restored it to like-new condition. Called them Thursday morning, cleaned that afternoon. That&apos;s the benefit of them being so close to Katy!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-700">JR</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">James R.</p>
                  <p className="text-sm text-gray-600">Grand Lakes - Tile & Grout</p>
                </div>
              </div>
            </div>

            {/* Cross Creek Ranch New Home */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-600 fill-purple-600" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;Just moved into our new Cross Creek Ranch home - builder carpet had construction dust everywhere! They cleaned the entire house before we moved in furniture. Professional work, fair price. Great way to start in our new Katy home!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-700">MP</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Michael P.</p>
                  <p className="text-sm text-gray-600">Cross Creek Ranch - New Construction</p>
                </div>
              </div>
            </div>

            {/* Seven Meadows Long-term */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-600 fill-purple-600" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;Been using them for years here in Seven Meadows. Always professional, always on time, always quality work. Our carpets look great year after year. That&apos;s why we keep calling them back. Highly recommend to all Katy neighbors!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-700">DW</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">David W.</p>
                  <p className="text-sm text-gray-600">Seven Meadows - Repeat Customer</p>
                </div>
              </div>
            </div>

            {/* Katy Pet Owner */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-600 fill-purple-600" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;Our dog had accidents on bedroom carpet - smell was horrible. Tried other cleaners with no luck. They guaranteed odor removal or we don&apos;t pay. Smell is 100% GONE! I was skeptical but they delivered. Worth every penny. Firethorne neighbors - call them!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-700">LT</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Lisa T.</p>
                  <p className="text-sm text-gray-600">Firethorne - Pet Odor Removal</p>
                </div>
              </div>
            </div>

            {/* Old Katy Value */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-purple-600 fill-purple-600" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;Our older Katy home has original carpet we wanted to preserve. They were honest about what could be cleaned vs replaced. Restored what we wanted to keep - looks amazing! Fair pricing, no pressure. Old Katy values with new technology!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-purple-700">RA</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Robert A.</p>
                  <p className="text-sm text-gray-600">Old Katy - Carpet Restoration</p>
                </div>
              </div>
            </div>

          </div>

          {/* More Reviews CTA */}
          <div className="mt-12 text-center bg-purple-100 rounded-xl p-8">
            <p className="text-lg text-gray-700 mb-4">
              <strong>420+ Katy families</strong> have trusted us with their homes
            </p>
            <p className="text-gray-600">
              Check us out on Google, Nextdoor, and Facebook for hundreds more Katy reviews
            </p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME DETAIL
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Flame className="w-4 h-4" />
              <span>FASTEST TO KATY - 30 MINUTES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why We&apos;re
              <span className="block text-purple-700">Katy&apos;s Fastest Service</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              30-minute average response time - faster than any competitor
            </p>
          </div>

          {/* Why So Fast */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-10 shadow-xl border-2 border-yellow-400 mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">Why We&apos;re So Fast to Katy</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Strategic Location:</strong> Positioned with direct I-10 and Grand Parkway access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Katy Priority:</strong> We prioritize Katy service - it&apos;s our #2 market</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Know the Routes:</strong> We know every Katy neighborhood and fastest routes</span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Efficient Scheduling:</strong> Route planning optimized for Katy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Always Ready:</strong> Truck loaded and ready to roll</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 mt-0.5" />
                    <span><strong>Emergency Capability:</strong> Water damage emergencies &lt;30 minutes 24/7</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Response Time by Community */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Response Time by Katy Community</h3>
            <div className="grid md:grid-cols-3 gap-6">

              {/* Fastest 25-30 min */}
              <div className="bg-green-50 rounded-xl p-6 shadow-lg border-2 border-green-400">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-8 h-8 text-green-600" />
                  <h4 className="text-xl font-bold text-gray-900">25-30 Minutes</h4>
                </div>
                <p className="text-sm font-bold text-green-700 mb-3">FASTEST RESPONSE</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Old Katy / Katy Proper</li>
                  <li>• Central Katy (77449)</li>
                  <li>• Southern Katy (77450)</li>
                  <li>• Parts of Seven Meadows</li>
                </ul>
              </div>

              {/* Standard 30-35 min */}
              <div className="bg-yellow-50 rounded-xl p-6 shadow-lg border-2 border-yellow-400">
                <div className="flex items-center gap-2 mb-4">
                  <Timer className="w-8 h-8 text-yellow-600" />
                  <h4 className="text-xl font-bold text-gray-900">30-35 Minutes</h4>
                </div>
                <p className="text-sm font-bold text-yellow-700 mb-3">STANDARD SERVICE</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Cinco Ranch (all villages)</li>
                  <li>• Grand Lakes</li>
                  <li>• Firethorne</li>
                  <li>• Cross Creek Ranch</li>
                  <li>• Elyson</li>
                  <li>• Jordan Ranch</li>
                </ul>
              </div>

              {/* Extended 35-40 min */}
              <div className="bg-blue-50 rounded-xl p-6 shadow-lg border-2 border-blue-400">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">35-40 Minutes</h4>
                </div>
                <p className="text-sm font-bold text-blue-700 mb-3">NORTHERN AREAS</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Far northern Katy</li>
                  <li>• Brookshire border areas</li>
                  <li>• Still faster than competitors!</li>
                </ul>
              </div>

            </div>
          </div>

          {/* What 30 Minutes Means */}
          <div className="bg-white rounded-xl p-10 shadow-xl border border-purple-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What 30-Minute Response Means for Katy Families</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-bold text-purple-700 mb-4">Maximum Flexibility:</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Call at 10 AM, cleaned by 11 AM, dry by 3 PM - entire process done same day</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Morning availability? Afternoon service easily achieved</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Last-minute needs accommodated when schedule permits</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold text-purple-700 mb-4">Emergency Ready:</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Water damage emergencies: We&apos;re there in 30 minutes or less 24/7</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Burst pipes, appliance leaks - fastest response in Katy</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5" />
                    <span>Minimize water damage with rapid professional response</span>
                  </li>
                </ul>
              </div>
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
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>TRANSPARENT PRICING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Honest Katy
              <span className="block text-purple-700">Pricing You Can Trust</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional quality at fair prices - no surprises, no hidden fees
            </p>
          </div>

          {/* Special Offer */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-10 shadow-2xl border-2 border-yellow-400 mb-12">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                <Flame className="w-4 h-4" />
                <span>SPECIAL KATY OFFER</span>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">3 Rooms for $99</h3>
              <p className="text-xl text-gray-700 mb-6">
                Perfect introductory offer for Katy homes
              </p>
              <p className="text-sm text-gray-600 mb-6">(Standard-sized rooms. Restrictions apply. Call for details.)</p>
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-purple-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-800 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call to Claim: (713) 730-2782
              </a>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* Residential Carpet */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Home className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Residential Carpet Cleaning</h3>
              <div className="mb-4">
                <p className="text-3xl font-bold text-purple-700">$35-$65</p>
                <p className="text-sm text-gray-600">per room</p>
              </div>
              <p className="text-gray-700 mb-4">
                Based on room size and condition. Typical Katy home (2,000-3,000 sq ft):
              </p>
              <p className="text-lg font-bold text-gray-900 mb-2">$225-$425</p>
              <p className="text-sm text-gray-600">whole house average</p>
            </div>

            {/* Tile & Grout */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tile & Grout Cleaning</h3>
              <div className="mb-4">
                <p className="text-3xl font-bold text-purple-700">$0.75-$1.50</p>
                <p className="text-sm text-gray-600">per square foot</p>
              </div>
              <p className="text-gray-700">
                Deep cleaning and restoration. Sealing available. Popular in Katy kitchens and bathrooms.
              </p>
            </div>

            {/* Natural Stone */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Natural Stone Cleaning</h3>
              <div className="mb-4">
                <p className="text-3xl font-bold text-purple-700">$2-$8</p>
                <p className="text-sm text-gray-600">per square foot</p>
              </div>
              <p className="text-gray-700 mb-2">
                Marble, travertine, granite restoration. Honing, polishing, sealing.
              </p>
              <p className="text-purple-700 font-semibold text-sm">
                Free assessment for Cinco Ranch/Jordan Ranch luxury homes
              </p>
            </div>

            {/* Upholstery */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Sofa className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Upholstery Cleaning</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">Custom Quote</p>
              <p className="text-gray-700">
                Based on furniture type, fabric, and condition. Sofas, chairs, sectionals. Safe chemical-free cleaning.
              </p>
            </div>

            {/* Pet Treatment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <PawPrint className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Pet Stain & Odor Removal</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">Custom Quote</p>
              <p className="text-gray-700 mb-2">
                Based on extent of damage. Guaranteed odor removal.
              </p>
              <p className="text-purple-700 font-semibold text-sm">
                If we can&apos;t eliminate the odor, you don&apos;t pay!
              </p>
            </div>

            {/* Water Damage */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <CloudRain className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Water Damage Restoration</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">24/7 Emergency</p>
              <p className="text-gray-700 mb-2">
                Based on extent of damage. Professional extraction and structural drying.
              </p>
              <p className="text-purple-700 font-semibold text-sm">
                30-minute emergency response to Katy!
              </p>
            </div>

            {/* Air Duct */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Wind className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Air Duct Cleaning</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">Custom Quote</p>
              <p className="text-gray-700">
                Based on home size and duct system. Improves air quality in Houston-area humidity.
              </p>
            </div>

            {/* Area Rug */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Package className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Area Rug Cleaning</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">Custom Quote</p>
              <p className="text-gray-700">
                Based on rug size, material, and condition. Oriental, Persian, specialty rugs.
              </p>
            </div>

            {/* Commercial */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-purple-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Commercial Cleaning</h3>
              <p className="text-2xl font-bold text-purple-700 mb-4">Custom Quote</p>
              <p className="text-gray-700">
                Based on facility size and scope. Katy businesses, I-10 corridor, Grand Parkway offices.
              </p>
            </div>

          </div>

          {/* Pricing Promise */}
          <div className="bg-purple-100 rounded-xl p-8 border border-purple-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Pricing Promise to Katy</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-purple-700 mx-auto mb-4" />
                <h4 className="font-bold text-gray-900 mb-2">No Hidden Fees</h4>
                <p className="text-sm text-gray-600">What we quote is what you pay - transparent pricing</p>
              </div>
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-purple-700 mx-auto mb-4" />
                <h4 className="font-bold text-gray-900 mb-2">No Travel Charges</h4>
                <p className="text-sm text-gray-600">30 minutes from Katy = no extra fees for distance</p>
              </div>
              <div className="text-center">
                <CheckCircle2 className="w-12 h-12 text-purple-700 mx-auto mb-4" />
                <h4 className="font-bold text-gray-900 mb-2">Free Quotes Always</h4>
                <p className="text-sm text-gray-600">No obligation estimates - know cost before we start</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: FAQ
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>KATY FAQ</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Common Questions
              <span className="block text-purple-700">From Katy Homeowners</span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our Katy service
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-purple-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-purple-50 transition-colors"
                >
                  <span className="text-lg font-bold text-gray-900 pr-8">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-purple-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-purple-700 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-12 text-center bg-purple-100 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Still Have Questions?</h3>
            <p className="text-gray-700 mb-6">
              We&apos;re happy to answer any questions about cleaning your Katy home
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-purple-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-800 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-white text-purple-700 border-2 border-purple-700 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Us
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-purple-700 border-2 border-purple-700 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Email Form
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY KATY TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Shield className="w-4 h-4" />
              <span>TRUSTED BY 420+ KATY FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why 420+ Katy Families
              <span className="block text-purple-700">Trust Us With Their Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From Cinco Ranch to Cross Creek Ranch - Katy&apos;s most popular choice
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* 420+ Katy Customers */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-400">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-gray-900" />
              </div>
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Flame className="w-3 h-3" />
                <span>MOST POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">420+ Katy Customers</h3>
              <p className="text-gray-700 mb-3">
                Highest suburban customer count. More Katy families choose us than any competitor. Word spreads fast in master-planned communities.
              </p>
              <p className="text-purple-700 font-bold">
                That&apos;s trust earned, not claimed.
              </p>
            </div>

            {/* 30-Minute Response */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 shadow-xl border-2 border-yellow-400">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-gray-900" />
              </div>
              <div className="inline-flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
                <Flame className="w-3 h-3" />
                <span>FASTEST TO KATY</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">30-Minute Response</h3>
              <p className="text-gray-700 mb-3">
                Fastest professional service to Katy. Same-day service easily achieved. Emergency water damage &lt;30 minutes 24/7.
              </p>
              <p className="text-purple-700 font-bold">
                Speed without sacrificing quality.
              </p>
            </div>

            {/* Katy ISD Focused */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Katy ISD Family Focused</h3>
              <p className="text-gray-700 mb-3">
                We understand Katy families. Chemical-free safe for kids. Work around school schedules. Fast drying so kids can play immediately.
              </p>
              <p className="text-purple-700 font-bold">
                Safe for Katy&apos;s most important asset: your family.
              </p>
            </div>

            {/* Chemical-Free Safe */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Chemical-Free Safe</h3>
              <p className="text-gray-700 mb-3">
                Proprietary Super Water technology. Zero harsh chemicals or soaps. Safe for kids, pets, allergy-friendly. Environmentally responsible.
              </p>
              <p className="text-purple-700 font-bold">
                Clean homes, healthy families.
              </p>
            </div>

            {/* Professional Equipment */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">TRUCK POWERED Professional</h3>
              <p className="text-gray-700 mb-3">
                10x more powerful than portable units. Deeper clean, faster drying. Diesel-powered unlimited capacity. Professional results matter.
              </p>
              <p className="text-purple-700 font-bold">
                Katy homes deserve professional equipment.
              </p>
            </div>

            {/* Master-Planned Specialists */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Master-Planned Community Specialists</h3>
              <p className="text-gray-700 mb-3">
                We know every Katy community. Hundreds of Cinco Ranch homes cleaned. Grand Lakes, Seven Meadows, Cross Creek Ranch - we&apos;ve been there.
              </p>
              <p className="text-purple-700 font-bold">
                Your neighbors already trust us.
              </p>
            </div>

            {/* Fair Pricing */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Honest Pricing</h3>
              <p className="text-gray-700 mb-3">
                Transparent - no hidden fees. Fair rates - quality at reasonable prices. 3 rooms for $99 special. No travel charges to Katy.
              </p>
              <p className="text-purple-700 font-bold">
                Professional service at prices Katy appreciates.
              </p>
            </div>

            {/* Nextdoor Favorite */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <BadgeCheck className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Nextdoor Neighborhood Favorite</h3>
              <p className="text-gray-700 mb-3">
                Verified by your Katy neighbors. Recommended throughout Cinco Ranch, Grand Lakes, and all Katy communities.
              </p>
              <p className="text-purple-700 font-bold">
                Real neighbor endorsements matter.
              </p>
            </div>

            {/* 35+ Years Experience */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">35+ Years Serving Area</h3>
              <p className="text-gray-700 mb-3">
                Over three decades of professional carpet and floor cleaning. Experience with all flooring types, all challenges, all solutions.
              </p>
              <p className="text-purple-700 font-bold">
                Experience you can trust.
              </p>
            </div>

            {/* Satisfaction Guaranteed */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Satisfaction Guaranteed</h3>
              <p className="text-gray-700 mb-3">
                We stand behind our work. If you&apos;re not satisfied, we&apos;ll make it right. Pet odor removal guaranteed or you don&apos;t pay.
              </p>
              <p className="text-purple-700 font-bold">
                Your satisfaction is our reputation.
              </p>
            </div>

          </div>

          {/* Bottom CTA */}
          <div className="bg-gradient-to-br from-purple-700 to-indigo-700 rounded-2xl p-10 text-white text-center shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Join 420+ Katy Families</h3>
            <p className="text-xl text-purple-100 mb-8">
              Experience why we&apos;re Katy&apos;s most popular cleaning choice
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Free Katy Quote
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 12: FINAL CTA
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Main CTA */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Flame className="w-4 h-4" />
              <span>KATY&apos;S MOST POPULAR SERVICE - 420+ CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Experience
              <span className="block text-purple-700">Katy&apos;s #1 Cleaning Service?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              30-minute response time. Chemical-free safe. TRUCK POWERED professional. Trusted by 420+ Katy families from Cinco Ranch to Cross Creek Ranch.
            </p>

            {/* Primary Contact Options */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <a
                href="tel:7137302782"
                className="flex flex-col items-center gap-3 bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300 hover:border-purple-500 transition-colors"
              >
                <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Call Now</h3>
                <p className="text-2xl font-bold text-purple-700">(713) 730-2782</p>
                <p className="text-sm text-gray-600">Fastest way to schedule</p>
              </a>

              <a
                href="sms:7137302782"
                className="flex flex-col items-center gap-3 bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300 hover:border-purple-500 transition-colors"
              >
                <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Text Us</h3>
                <p className="text-2xl font-bold text-purple-700">(713) 730-2782</p>
                <p className="text-sm text-gray-600">Quick questions? Text!</p>
              </a>

              <Link
                href="/contact"
                className="flex flex-col items-center gap-3 bg-white rounded-xl p-8 shadow-lg border-2 border-purple-300 hover:border-purple-500 transition-colors"
              >
                <div className="w-16 h-16 bg-purple-700 rounded-full flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Email Form</h3>
                <p className="text-xl font-bold text-purple-700">Free Quote</p>
                <p className="text-sm text-gray-600">24-hour response</p>
              </Link>
            </div>

            {/* Emergency Water Damage */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-lg border-2 border-red-300 mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <CloudRain className="w-10 h-10 text-red-600" />
                <h3 className="text-2xl font-bold text-gray-900">Emergency Water Damage?</h3>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                <strong>30-minute emergency response to Katy - 24/7 availability</strong>
              </p>
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                Emergency Line: (713) 730-2782
              </a>
            </div>
          </div>

          {/* Services Summary */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Complete Katy Services</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Home className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Residential Carpet</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Droplets className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Tile & Grout</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Sparkles className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Natural Stone</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Sofa className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Upholstery</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <PawPrint className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Pet Stain & Odor</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <CloudRain className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Water Damage</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Wind className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Air Duct</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Package className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Area Rug</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow border border-purple-200 text-center">
                <Building2 className="w-8 h-8 text-purple-700 mx-auto mb-2" />
                <p className="font-semibold text-gray-900">Commercial</p>
              </div>
            </div>
          </div>

          {/* Communities Summary */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">All Katy Neighborhoods</h3>
            <div className="bg-white rounded-xl p-8 shadow-lg border border-purple-200">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-bold text-purple-700 mb-2">Master-Planned Communities</p>
                  <p className="text-sm text-gray-600">Cinco Ranch • Grand Lakes • Seven Meadows • Cross Creek Ranch • Firethorne • Elyson • Jordan Ranch</p>
                </div>
                <div>
                  <p className="font-bold text-purple-700 mb-2">Established Katy</p>
                  <p className="text-sm text-gray-600">Old Katy • Katy Proper • Nottingham Country • WestGreen • Falcon Ranch • Pine Mill Ranch</p>
                </div>
                <div>
                  <p className="font-bold text-purple-700 mb-2">All Katy ZIP Codes</p>
                  <p className="text-sm text-gray-600">77494 • 77493 • 77449 • 77450 • 77491 • 77492 • + Adjacent Areas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Final Promise */}
          <div className="bg-gradient-to-br from-purple-700 to-indigo-700 rounded-2xl p-10 text-white text-center shadow-2xl">
            <div className="flex justify-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h3 className="text-3xl font-bold mb-4">The Katy Standard</h3>
            <p className="text-xl text-purple-100 mb-6">
              30-minute response. 420+ customers. Chemical-free safe. TRUCK POWERED professional. Master-planned community specialists.
            </p>
            <p className="text-2xl font-bold mb-8">
              That&apos;s why we&apos;re Katy&apos;s #1 choice.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-10 py-5 rounded-lg font-bold text-xl hover:bg-yellow-300 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Call Katy&apos;s #1: (713) 730-2782
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
