export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import {
  CheckCircle,
  Phone,
  Mail,
  ArrowRight,
  Shield,
  Award,
  Star,
  AlertTriangle,
  Clock,
  Droplet,
  Wind,
  Zap,
  Home,
  TrendingUp,
  FileText,
  Users,
  MapPin,
  DollarSign,
  Camera,
  Target,
  RefreshCw,
  Heart,
  Package,
  Flame,
  CloudRain,
  ThermometerSun,
  Wrench,
  Building2,
  Calendar
} from 'lucide-react'

export const metadata: Metadata = {
  title: '24/7 Emergency Water Damage Restoration Houston | Fast Response | Dirt Free',
  description: 'Emergency water damage restoration in Houston. 24/7 response, under 2 hours. Stop flooding, prevent mold, insurance help. TRUCK POWERED equipment. Call now (713) 730-2782',
  keywords: 'water damage restoration Houston, emergency water removal, flood cleanup Houston, burst pipe repair, mold prevention, 24/7 water damage, sewage cleanup, storm damage Houston',
  openGraph: {
    title: '24/7 Emergency Water Damage - Houston - Dirt Free',
    description: 'Water emergency? Call (713) 730-2782. Available 24/7. Fast response, professional equipment, insurance help.',
    type: 'website',
  },
}

export default function WaterDamageRestorationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup - EmergencyService */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EmergencyService",
            "serviceType": "Water Damage Restoration",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Dirt Free Carpet",
              "telephone": "(713) 730-2782",
              "email": "dirtfreecarpet@ymail.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Houston",
                "addressRegion": "TX"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "00:00",
                "closes": "23:59"
              },
              "areaServed": ["Houston", "Katy", "Cypress", "Sugar Land", "The Woodlands", "Pearland", "Spring", "Tomball"],
              "foundingDate": "1990",
              "priceRange": "$$"
            },
            "description": "24/7 emergency water damage restoration and flood cleanup services. Fast response, mold prevention, insurance assistance."
          })
        }}
      />

      {/* 1. EMERGENCY HERO SECTION */}
      <section className="relative bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-16 md:py-20 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Emergency Alert Banner */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-6 md:p-8 mb-8 shadow-2xl border-4 border-red-700">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <AlertTriangle className="w-10 h-10 md:w-12 md:h-12 animate-pulse" />
                <h2 className="text-2xl md:text-4xl font-bold">WATER EMERGENCY?</h2>
                <AlertTriangle className="w-10 h-10 md:w-12 md:h-12 animate-pulse" />
              </div>

              <p className="text-xl md:text-2xl font-bold mb-4">CALL NOW FOR IMMEDIATE RESPONSE</p>

              <a
                href="tel:7137302782"
                className="inline-block bg-white text-red-600 hover:bg-gray-100 font-black text-3xl md:text-5xl px-8 md:px-12 py-4 md:py-6 rounded-xl transition-all shadow-2xl mb-4 border-4 border-white"
              >
                (713) 730-2782
              </a>

              <div className="grid md:grid-cols-3 gap-2 md:gap-4 mt-6 text-sm md:text-base">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <Clock className="w-5 h-5 mx-auto mb-1" />
                  <div className="font-bold">Available 24 Hours</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <Calendar className="w-5 h-5 mx-auto mb-1" />
                  <div className="font-bold">7 Days a Week</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                  <Zap className="w-5 h-5 mx-auto mb-1" />
                  <div className="font-bold">Response Under 2 Hours</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
                24/7 Emergency Water Damage Restoration in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-gray-700 font-semibold">
                Fast Response • Prevent Mold • Insurance Assistance • TRUCK POWERED Equipment
              </p>

              {/* Urgent Situations */}
              <div className="bg-white rounded-xl p-6 mb-6 shadow-lg border-2 border-orange-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Urgent Situations We Handle:</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-sm font-semibold">Flooding or Standing Water</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-sm font-semibold">Burst Pipes or Plumbing Failures</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-sm font-semibold">Storm or Roof Damage</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-sm font-semibold">Sewage Backup or Contamination</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Licensed & Insured
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold">
                  <Award className="w-4 h-4 text-amber-600" />
                  35+ Years Experience
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  Certified Technicians
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-5 rounded-lg text-xl transition-colors shadow-xl border-2 border-red-700"
                >
                  <Phone className="w-6 h-6" />
                  CALL NOW: (713) 730-2782
                </a>
                <a
                  href="sms:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-5 rounded-lg text-xl transition-colors shadow-xl"
                >
                  <Mail className="w-6 h-6" />
                  Text for Response
                </a>
              </div>

              <p className="mt-4 text-gray-600 font-semibold">
                ⏱️ Every Minute Counts - We're Ready to Help
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-gradient-to-br from-white to-red-100 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white">
                <div className="text-center text-gray-600">
                  <Droplet className="w-32 h-32 mx-auto mb-4 text-red-600" />
                  <p className="text-sm font-semibold">Hero Image: Emergency response team</p>
                  <p className="text-xs">(Professional crew with equipment, helping homeowner)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA - Always Visible */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-red-600 to-orange-600 p-4 shadow-2xl">
        <a
          href="tel:7137302782"
          className="flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-gray-100 font-black text-xl px-6 py-4 rounded-lg transition-all shadow-xl"
        >
          <Phone className="w-6 h-6" />
          EMERGENCY: (713) 730-2782
        </a>
      </div>

      {/* 2. IMMEDIATE GUIDANCE SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What to Do RIGHT NOW If You Have Water Damage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay Calm. Follow These Steps. We're Here to Help.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Step 1: Safety */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 border-l-4 border-red-600">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-7 h-7 text-red-600" />
                    ENSURE SAFETY FIRST
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">•</span>
                      <span>If water is near electrical outlets or appliances, turn off electricity at breaker box</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">•</span>
                      <span>Do NOT enter standing water if electricity is on</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">•</span>
                      <span>If sewage is involved, avoid all contact</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">•</span>
                      <span>Evacuate if structural damage is visible</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-lg font-bold text-red-900">Your safety comes first - don't risk injury</p>
                </div>
              </div>
            </div>

            {/* Step 2: Stop Water */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Droplet className="w-7 h-7 text-blue-600" />
                    STOP THE WATER SOURCE (If Possible)
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Shut off main water valve if pipe burst</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Turn off supply to leaking appliance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Cover roof leaks with tarp if safe to access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Close windows if storm-related</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-sm text-gray-600 italic">If you can't stop it safely, wait for professionals</p>
                </div>
              </div>
            </div>

            {/* Step 3: Call Us */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-l-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Phone className="w-7 h-7 text-green-600" />
                    CALL US IMMEDIATELY
                  </h3>
                  <div className="bg-white rounded-lg p-6 mb-4 shadow-md">
                    <a href="tel:7137302782" className="block text-center">
                      <p className="text-sm font-semibold text-gray-600 mb-2">24/7 Emergency Line</p>
                      <p className="text-4xl font-black text-green-600 hover:text-green-700">(713) 730-2782</p>
                    </a>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Describe the situation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>We'll provide immediate guidance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>We dispatch team to your location</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Average response time: Under 2 hours</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-lg font-bold text-green-900">Time is critical - every minute matters</p>
                </div>
              </div>
            </div>

            {/* Step 4: While Waiting */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 border-l-4 border-purple-600">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                  4
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    WHILE WAITING FOR US (If Safe):
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Remove standing water with towels/mop if minimal</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Move furniture to dry areas if possible</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Remove wet rugs and items</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Place aluminum foil under furniture legs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Open windows for ventilation (if weather permits)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold mt-1">•</span>
                      <span>Take photos for insurance documentation</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-sm text-gray-600 italic">Only if SAFE - don't risk injury or exposure to contaminated water</p>
                </div>
              </div>
            </div>

            {/* Step 5: What NOT to Do */}
            <div className="bg-gradient-to-r from-gray-100 to-slate-100 rounded-xl p-8 border-l-4 border-gray-600">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gray-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                  5
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-7 h-7 text-red-600" />
                    WHAT NOT TO DO
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span>Don't use regular vacuum to remove water (electrocution risk)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span>Don't use household fans (can spread mold)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span>Don't ignore water damage hoping it will dry</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span>Don't delay calling professionals (mold grows in 24-48 hours)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold mt-1">✗</span>
                      <span>Don't attempt extensive work yourself</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* We Handle Everything Else */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-8 max-w-4xl mx-auto mt-12">
            <h3 className="text-3xl font-bold mb-6 text-center">WE HANDLE EVERYTHING ELSE</h3>
            <p className="text-xl mb-6 text-center">Once we arrive:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Professional water extraction</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Industrial drying equipment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Moisture detection and monitoring</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Mold prevention treatment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Structural drying</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Insurance documentation assistance</span>
              </div>
              <div className="flex items-center gap-2 md:col-span-2">
                <CheckCircle className="w-6 h-6 flex-shrink-0" />
                <span>Complete restoration coordination</span>
              </div>
            </div>
            <p className="text-xl font-semibold mt-8 text-center">You're not alone. Help is on the way.</p>
            <div className="text-center mt-6">
              <a href="tel:7137302782" className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-black text-2xl px-10 py-4 rounded-xl transition-all shadow-xl">
                CALL NOW: (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY TIME MATTERS SECTION - CRITICAL */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The 24-48 Hour Window: Why Immediate Response is Critical
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Water Damage Isn't Just About Water - It's About What Happens Next
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 max-w-5xl mx-auto mb-12 shadow-xl">
            <p className="text-lg text-gray-700 mb-6">
              Water damage creates a cascading series of problems that worsen exponentially over time. Here's what happens if water damage isn't addressed immediately:
            </p>
          </div>

          {/* THE TIMELINE OF DAMAGE */}
          <div className="max-w-6xl mx-auto space-y-8">
            {/* 1-24 Hours */}
            <div className="bg-gradient-to-r from-yellow-100 to-amber-100 rounded-2xl p-8 border-l-8 border-yellow-500">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-10 h-10 text-yellow-600" />
                <h3 className="text-3xl font-bold text-gray-900">Within 1-24 Hours: ⏰</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Already Happening:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Water spreads rapidly through porous materials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Carpet and pad begin absorbing water</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Drywall starts wicking moisture upward</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Wood flooring begins swelling and warping</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Paper materials (documents, photos) begin deteriorating</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Metal surfaces start to tarnish</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Health Risks:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Standing water becomes bacterial breeding ground</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Contamination spreads from water source</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Slip and fall hazards present</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-600 text-white rounded-lg p-4">
                <p className="text-lg font-bold">Action Window: This is the GOLDEN WINDOW for prevention. Immediate response can prevent most secondary damage.</p>
              </div>
            </div>

            {/* 24-48 Hours - CRITICAL THRESHOLD */}
            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-8 border-l-8 border-red-600 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600 animate-pulse" />
                <h3 className="text-3xl font-bold text-gray-900">24-48 Hours: 🚨 CRITICAL THRESHOLD</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Damage Accelerating:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span><strong className="text-red-900">MOLD BEGINS GROWING</strong> - This is the critical threshold</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Musty odors develop</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Drywall begins swelling and cracking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Metal corrosion accelerates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Wood continues warping and swelling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Paint and wallpaper start peeling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 font-bold">•</span>
                      <span>Subflooring damage begins</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Health Risks:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Mold spores become airborne</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Bacteria multiply exponentially</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Respiratory irritation begins</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>Contamination embedded in materials</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-red-700 text-white rounded-lg p-4">
                <p className="text-lg font-bold">Action Window: URGENT - Mold prevention still possible with immediate action, but window is closing fast.</p>
              </div>
            </div>

            {/* 48+ Hours to 1 Week */}
            <div className="bg-gradient-to-r from-red-200 to-rose-200 rounded-2xl p-8 border-l-8 border-red-800">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-10 h-10 text-red-800" />
                <h3 className="text-3xl font-bold text-gray-900">48+ Hours to 1 Week: ⚠️</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Severe Damage Occurring:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span><strong>MOLD GROWTH VISIBLE AND EXTENSIVE</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>Structural damage to wood framing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>Drywall must likely be replaced (not dried)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>Severe warping of wood floors and furniture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>Biohazard concerns with contaminated water</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>HVAC system contamination if water reached ducts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-800 font-bold">•</span>
                      <span>Electrical system damage</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Health Risks:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-800 flex-shrink-0 mt-0.5" />
                      <span>Serious mold infestation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-800 flex-shrink-0 mt-0.5" />
                      <span>Toxic mold species may develop</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-800 flex-shrink-0 mt-0.5" />
                      <span>Bacterial contamination severe</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-800 flex-shrink-0 mt-0.5" />
                      <span>Indoor air quality compromised</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-800 flex-shrink-0 mt-0.5" />
                      <span>Health symptoms appear in occupants</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-600 text-white rounded-lg p-4">
                <p className="text-lg font-bold">Cost Impact: Restoration costs increase 3-5x compared to immediate response. Many items that could have been saved are now total losses.</p>
              </div>
            </div>

            {/* 1+ Week - Catastrophic */}
            <div className="bg-gradient-to-r from-gray-800 to-black text-white rounded-2xl p-8 border-l-8 border-red-900">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-10 h-10 text-red-500" />
                <h3 className="text-3xl font-bold">1+ Week: 💀 CATASTROPHIC</h3>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Extensive mold remediation required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Major structural repairs needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Most contents are total losses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Long-term health hazards established</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Possible building condemnation in extreme cases</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span className="text-lg">Insurance complications increase</span>
                </li>
              </ul>

              <div className="bg-red-900 rounded-lg p-4">
                <p className="text-xl font-bold">Why Most Insurance Claims Are Denied: Delayed response. Insurance companies require "immediate mitigation of damages." Waiting days or weeks can void coverage.</p>
              </div>
            </div>
          </div>

          {/* Cost Comparison */}
          <div className="max-w-5xl mx-auto mt-12">
            <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">THE COST OF DELAY:</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl p-8 border-4 border-green-500">
                <h4 className="text-2xl font-bold text-green-900 mb-6 text-center">Immediate Response (0-24 hours)</h4>
                <ul className="space-y-3 text-gray-700 mb-6">
                  <li className="flex justify-between">
                    <span>Water extraction:</span>
                    <span className="font-bold">$1,500-3,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Structural drying:</span>
                    <span className="font-bold">$2,000-4,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Prevention treatment:</span>
                    <span className="font-bold">$500-1,000</span>
                  </li>
                  <li className="flex justify-between border-t-2 border-green-300 pt-2">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-xl text-green-700">$4,000-8,000</span>
                  </li>
                </ul>
                <div className="bg-green-600 text-white rounded-lg p-4">
                  <ul className="space-y-2 text-sm">
                    <li>✓ Most contents saved</li>
                    <li>✓ No mold remediation needed</li>
                    <li>✓ Covered by insurance</li>
                    <li>✓ 3-5 day restoration</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-100 to-rose-100 rounded-xl p-8 border-4 border-red-500">
                <h4 className="text-2xl font-bold text-red-900 mb-6 text-center">Delayed Response (48+ hours)</h4>
                <ul className="space-y-3 text-gray-700 mb-6">
                  <li className="flex justify-between">
                    <span>Water extraction:</span>
                    <span className="font-bold">$2,000-4,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Mold remediation:</span>
                    <span className="font-bold text-red-700">$5,000-15,000 ⬆️</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Drywall replacement:</span>
                    <span className="font-bold text-red-700">$3,000-8,000 ⬆️</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Structural repairs:</span>
                    <span className="font-bold text-red-700">$5,000-15,000 ⬆️</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Content loss:</span>
                    <span className="font-bold text-red-700">$10,000+ ⬆️</span>
                  </li>
                  <li className="flex justify-between border-t-2 border-red-300 pt-2">
                    <span className="font-bold">Total:</span>
                    <span className="font-bold text-xl text-red-700">$25,000-50,000+</span>
                  </li>
                </ul>
                <div className="bg-red-700 text-white rounded-lg p-4">
                  <ul className="space-y-2 text-sm">
                    <li>✗ Most contents lost</li>
                    <li>✗ Extensive mold work required</li>
                    <li>✗ Possible insurance denial</li>
                    <li>✗ 2-4 week restoration</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8 mt-8 text-center">
              <p className="text-2xl font-bold mb-4">The math is clear: Fast response saves money, property, and health.</p>
              <a href="tel:7137302782" className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-black text-3xl px-10 py-5 rounded-xl transition-all shadow-xl mt-4">
                DON'T WAIT: (713) 730-2782
              </a>
            </div>
          </div>

          {/* Why We Understand Urgency */}
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto mt-12 shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">WE UNDERSTAND THE URGENCY</h3>
            <p className="text-lg text-gray-700 mb-6">This is why we offer:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>24/7 emergency response - no answering service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>Average response time under 2 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>Industrial equipment on every truck</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>Immediate extraction begins on arrival</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>Real-time moisture monitoring</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>Mold prevention protocols</span>
              </div>
              <div className="flex items-center gap-2 md:col-span-2">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span>35+ years emergency restoration experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TYPES OF WATER DAMAGE SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Understanding Water Damage Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Not All Water Damage is the Same - Category Determines Response
            </p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl p-6 mb-12 max-w-4xl mx-auto">
            <p className="text-gray-700 mb-2">
              <strong className="text-gray-900">Industry Standard:</strong> Water damage is classified into three categories based on contamination level and health risk. Understanding your category helps you understand the urgency and approach.
            </p>
            <p className="text-sm text-gray-600 italic">
              When in doubt, always treat as the higher category and call professionals immediately.
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Category 1: Clean Water */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border-4 border-blue-400 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                    1
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Category 1: Clean Water</h3>
                    <p className="text-lg text-blue-700 font-semibold">Lowest Risk - But Still Urgent</p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <Droplet className="w-20 h-20 text-blue-500" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Water Source:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Burst supply lines or pipes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Leaking faucets or fixtures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Appliance malfunctions (water heaters, ice makers)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Rainwater (if not contaminated)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span>Melting ice or snow</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Characteristics:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Water is sanitary at source</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>No immediate health risk from contact</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Can become Category 2 if left untreated</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>Still causes significant property damage</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Response & Cost:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Typical Response:</strong></p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Water extraction</li>
                      <li>• Structural drying</li>
                      <li>• Dehumidification</li>
                      <li>• Monitoring</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Cost Range:</strong></p>
                    <p className="text-2xl font-bold text-blue-600">$2,000 - $8,000</p>
                    <p className="text-xs text-gray-500 mt-1">Depends on extent and response time</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-600 text-white rounded-lg p-4">
                <p className="font-bold mb-2">⚠️ DON'T BE FOOLED: "Clean" water still requires immediate professional response.</p>
                <p className="text-sm">Category 1 becomes Category 2 within hours as bacteria grow. Mold starts in 24-48 hours regardless of category.</p>
              </div>
            </div>

            {/* Category 2: Gray Water */}
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-2xl p-8 border-4 border-yellow-500 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-yellow-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                    2
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Category 2: Gray Water</h3>
                    <p className="text-lg text-yellow-700 font-semibold">Moderate Risk - Significant Contamination</p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <AlertTriangle className="w-20 h-20 text-yellow-500" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Water Source:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Washing machine overflow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Dishwasher overflow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Toilet overflow (no feces - urine only)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Sump pump failures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Aquarium leaks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span>Water bed leaks</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Characteristics:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Contains chemicals, detergents, or biological matter</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Can cause illness if ingested</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>May cause discomfort if contacted</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>Can become Category 3 if left untreated</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">•</span>
                      <span>High bacterial content</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Response & Cost:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Required Response:</strong></p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• All Category 1 measures PLUS:</li>
                      <li>• Antimicrobial treatment</li>
                      <li>• Protective equipment required</li>
                      <li>• Carpet padding usually discarded</li>
                      <li>• Porous materials may need removal</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Cost Range:</strong></p>
                    <p className="text-2xl font-bold text-yellow-600">$4,000 - $12,000</p>
                    <p className="text-xs text-gray-500 mt-1">Higher due to contamination</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-600 text-white rounded-lg p-4">
                <p className="font-bold mb-2">⚠️ AVOID CONTACT: Gray water requires professional handling with proper PPE.</p>
                <p className="text-sm">Do not attempt DIY cleanup. Contamination risk increases rapidly. Professional antimicrobial treatment essential.</p>
              </div>
            </div>

            {/* Category 3: Black Water */}
            <div className="bg-gradient-to-r from-red-100 to-rose-100 rounded-2xl p-8 border-4 border-red-700 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                    3
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">Category 3: Black Water</h3>
                    <p className="text-lg text-red-700 font-semibold">HIGHEST RISK - BIOHAZARD</p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <Flame className="w-20 h-20 text-red-700 animate-pulse" />
                </div>
              </div>

              <div className="bg-red-800 text-white rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-8 h-8 flex-shrink-0" />
                  <p className="text-xl font-bold">EXTREME DANGER - DO NOT CONTACT</p>
                </div>
                <p className="text-sm">Category 3 water is grossly contaminated and contains pathogenic agents. Contact can cause serious illness or death. CALL PROFESSIONALS IMMEDIATELY - DO NOT ATTEMPT CLEANUP.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Water Source:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <span><strong>Sewage backup</strong> (toilet, drain lines)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <span><strong>Flooding from rivers, streams</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <span><strong>Storm surge</strong> (hurricanes, tropical storms)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <span>Any Category 1 or 2 water left standing 48+ hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Flame className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <span>Water with soil contamination</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Health Risks:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>E. coli</strong> and other bacteria</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>Viruses</strong> (Hepatitis, Norovirus)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>Parasites</strong> and protozoans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>Fungi</strong> and mold spores</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>Pesticides, chemicals</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-700 font-bold">•</span>
                      <span><strong>Heavy metals</strong></span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-4">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Response & Cost:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Required Response:</strong></p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Full protective equipment (hazmat)</li>
                      <li>• Contaminated materials REMOVED (not cleaned)</li>
                      <li>• Carpet, padding, drywall disposed</li>
                      <li>• Extensive antimicrobial treatment</li>
                      <li>• Air scrubbing with HEPA filtration</li>
                      <li>• Possible structural demolition</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-gray-700 mb-2"><strong>Cost Range:</strong></p>
                    <p className="text-2xl font-bold text-red-700">$7,000 - $30,000+</p>
                    <p className="text-xs text-gray-500 mt-1">Extensive work required</p>
                  </div>
                </div>
              </div>

              <div className="bg-red-900 text-white rounded-lg p-4">
                <p className="font-bold mb-2 text-xl">🚨 EMERGENCY PROTOCOL:</p>
                <ul className="space-y-2 text-sm">
                  <li>✓ Evacuate affected areas immediately</li>
                  <li>✓ Do not touch anything</li>
                  <li>✓ Keep children and pets away</li>
                  <li>✓ Turn off HVAC to prevent airborne spread</li>
                  <li>✓ Call professionals - DO NOT DELAY</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Common Houston Water Damage Scenarios */}
          <div className="mt-16 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Common Houston Water Damage Scenarios</h3>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <CloudRain className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Hurricane/Tropical Storm Flooding</h4>
                <p className="text-gray-600 mb-3">Houston's #1 emergency water damage source. Storm surge and flash flooding bring Category 3 water.</p>
                <p className="text-sm text-red-700 font-bold">Category: 3 (Black Water)</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <Droplet className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Heavy Rain / Flash Flooding</h4>
                <p className="text-gray-600 mb-3">Houston receives 50+ inches annually. Flash floods can happen in minutes during heavy rainfall events.</p>
                <p className="text-sm text-red-700 font-bold">Category: 3 (Black Water)</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <Zap className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Burst Pipes</h4>
                <p className="text-gray-600 mb-3">Rare cold snaps cause pipe bursts. Also occurs with old infrastructure and high water pressure.</p>
                <p className="text-sm text-blue-700 font-bold">Category: 1 (Clean Water)</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <ThermometerSun className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">HVAC Failures</h4>
                <p className="text-gray-600 mb-3">AC condensation pan overflows. Common in Houston's year-round AC climate.</p>
                <p className="text-sm text-blue-700 font-bold">Category: 1-2 (Clean to Gray)</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <Home className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Roof Leaks</h4>
                <p className="text-gray-600 mb-3">Storm damage, missing shingles, or aging roofs allow water infiltration during rain events.</p>
                <p className="text-sm text-blue-700 font-bold">Category: 1 (Clean Water)</p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <AlertTriangle className="w-12 h-12 text-red-600 mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-3">Sewage Backup</h4>
                <p className="text-gray-600 mb-3">Older Houston infrastructure can cause sewer line backups, especially during heavy rain.</p>
                <p className="text-sm text-red-700 font-bold">Category: 3 (Black Water)</p>
              </div>
            </div>

            <div className="bg-amber-100 border-l-4 border-amber-600 rounded-lg p-6 mt-8">
              <p className="text-gray-900 font-bold mb-2">Houston-Specific Challenges:</p>
              <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Hurricane territory - seasonal flooding risk</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Flash flood capital of the U.S.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>High humidity accelerates mold growth</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Older infrastructure and drainage systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Expansive clay soil causes foundation issues</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Below sea level in many areas</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Not Sure What Category? */}
          <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-2xl p-8 mt-12 text-center shadow-2xl">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4 animate-pulse" />
            <h3 className="text-3xl font-bold mb-4">Not Sure What Category You Have?</h3>
            <p className="text-xl mb-6">When in doubt, treat it as MORE dangerous and call immediately.</p>
            <p className="text-lg mb-8">Our certified technicians will assess on arrival and take appropriate precautions.</p>
            <a href="tel:7137302782" className="inline-block bg-white text-red-600 hover:bg-gray-100 font-black text-3xl px-12 py-5 rounded-xl transition-all shadow-xl">
              DON'T RISK IT: (713) 730-2782
            </a>
            <p className="mt-6 text-sm">Available 24/7 - We respond in under 2 hours</p>
          </div>
        </div>
      </section>

      {/* 5. EMERGENCY RESPONSE PROCESS SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Emergency Response Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Systematic, Proven, Fast - From Your Call to Complete Restoration
            </p>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-6 max-w-4xl mx-auto mb-12 shadow-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Clock className="w-10 h-10" />
                <div>
                  <p className="text-sm font-semibold">AVERAGE RESPONSE TIME</p>
                  <p className="text-3xl font-black">Under 2 Hours</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-10 h-10" />
                <div>
                  <p className="text-sm font-semibold">AVAILABLE</p>
                  <p className="text-3xl font-black">24/7/365</p>
                </div>
              </div>
              <a href="tel:7137302782" className="bg-white text-blue-600 hover:bg-gray-100 font-black text-xl px-8 py-4 rounded-lg transition-all shadow-lg">
                CALL NOW
              </a>
            </div>
          </div>

          {/* 10-Step Process */}
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Step 1: Emergency Call */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-red-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    1
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Phone className="w-6 h-6 text-red-600" />
                    Emergency Call Received
                  </h3>
                  <p className="text-gray-700 mb-3">You call <a href="tel:7137302782" className="text-blue-600 font-bold hover:underline">(713) 730-2782</a> - a real person answers (no voicemail, no waiting)</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>We assess your emergency situation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Provide immediate safety guidance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Dispatch nearest crew to your location</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Provide estimated arrival time</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-red-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-red-900">Timeline: 5-10 minutes - Team dispatched immediately</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Rapid Response */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-orange-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    2
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-orange-600" />
                    Rapid Response - Team Arrives
                  </h3>
                  <p className="text-gray-700 mb-3">Certified technicians arrive with truck-mounted equipment</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Full protective equipment on board</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Industrial water extraction equipment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Moisture detection technology</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Commercial dehumidifiers and air movers</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-orange-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-orange-900">Timeline: Under 2 hours average arrival time</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Emergency Assessment */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-yellow-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    3
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Target className="w-6 h-6 text-yellow-600" />
                    Emergency Assessment & Safety Check
                  </h3>
                  <p className="text-gray-700 mb-3">Comprehensive inspection to understand scope and urgency</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Identify water source and category (1, 2, or 3)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Check for electrical and structural hazards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Measure extent of water migration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Use thermal imaging and moisture meters</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Document for insurance purposes (photos, notes)</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-yellow-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-yellow-900">Timeline: 20-30 minutes - Detailed inspection</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Immediate Water Extraction */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-blue-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    4
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Droplet className="w-6 h-6 text-blue-600" />
                    Immediate Water Extraction Begins
                  </h3>
                  <p className="text-gray-700 mb-3">TRUCK POWERED extraction removes standing water rapidly</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Truck-mounted extractors (3x more powerful than portable)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Remove water from carpets, padding, flooring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Extract water from furniture and upholstery</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Work continues until no standing water remains</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-blue-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-blue-900">Timeline: 1-4 hours depending on water volume - THIS IS CRITICAL</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5: Moisture Detection */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-purple-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    5
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Camera className="w-6 h-6 text-purple-600" />
                    Moisture Detection & Mapping
                  </h3>
                  <p className="text-gray-700 mb-3">Find hidden moisture that leads to mold growth</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Thermal imaging cameras detect moisture in walls</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Moisture meters measure saturation levels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Create moisture map of entire affected area</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Identify areas requiring focused drying</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-purple-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-purple-900">Timeline: 30-60 minutes - Technology-driven precision</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 6: Structural Drying Setup */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-green-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    6
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Wind className="w-6 h-6 text-green-600" />
                    Strategic Drying Equipment Placement
                  </h3>
                  <p className="text-gray-700 mb-3">Industrial equipment positioned for maximum efficiency</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Commercial-grade dehumidifiers strategically placed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>High-velocity air movers create airflow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>HEPA air scrubbers if contamination present</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Antimicrobial treatment applied (Cat 2 & 3)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Equipment runs 24/7 until dry</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-green-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-green-900">Timeline: 1-2 hours setup - Equipment runs 3-7 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 7: Daily Monitoring */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-cyan-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    7
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <RefreshCw className="w-6 h-6 text-cyan-600" />
                    Daily Monitoring & Progress Tracking
                  </h3>
                  <p className="text-gray-700 mb-3">We check progress daily until complete dryness achieved</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Daily site visits by technicians</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Moisture readings documented daily</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Equipment adjusted as needed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Regular communication with you</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Insurance updates as needed</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-cyan-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-cyan-900">Timeline: Daily visits throughout drying period (typically 3-7 days)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 8: Mold Prevention */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-amber-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    8
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-amber-600" />
                    Mold Prevention & Treatment
                  </h3>
                  <p className="text-gray-700 mb-3">Prevent the 24-48 hour mold growth window</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Antimicrobial application to all affected surfaces</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>EPA-approved mold prevention treatment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Air scrubbing with HEPA filtration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Deodorization if needed</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-amber-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-amber-900">Timeline: Applied during initial response and throughout drying</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 9: Final Inspection */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-indigo-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    9
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Award className="w-6 h-6 text-indigo-600" />
                    Final Inspection & Verification
                  </h3>
                  <p className="text-gray-700 mb-3">Ensure complete dryness before equipment removal</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Comprehensive moisture testing of all materials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Verify readings match dry standards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Thermal imaging to confirm no hidden moisture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Document final readings for insurance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Walk-through with homeowner</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-indigo-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-indigo-900">Timeline: 1-2 hours - Thorough final inspection</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 10: Complete Restoration */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border-l-4 border-emerald-600">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xl md:text-2xl">
                    10
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Heart className="w-6 h-6 text-emerald-600" />
                    Complete Restoration & Follow-Up
                  </h3>
                  <p className="text-gray-700 mb-3">Your property returned to pre-loss condition</p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Equipment removal and area cleanup</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Coordinate repairs if needed (carpet, drywall, etc.)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Final insurance documentation submitted</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Detailed restoration report provided</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Follow-up call to ensure satisfaction</span>
                    </li>
                  </ul>
                  <div className="mt-4 bg-emerald-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-emerald-900">Timeline: Final day - Complete project closure</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency CTA */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-2xl p-8 mt-12 text-center shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">START THIS PROCESS RIGHT NOW</h3>
            <p className="text-xl mb-6">Every minute counts. Our team is standing by 24/7.</p>
            <a href="tel:7137302782" className="inline-block bg-white text-red-600 hover:bg-gray-100 font-black text-3xl px-12 py-5 rounded-xl transition-all shadow-xl">
              CALL: (713) 730-2782
            </a>
            <p className="mt-6 text-lg">We'll dispatch immediately and guide you through each step.</p>
          </div>

          {/* Why Our Process Works */}
          <div className="bg-white rounded-2xl p-8 mt-12 shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">Why Our 10-Step Process Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Systematic</h4>
                <p className="text-sm text-gray-600">Nothing missed, nothing forgotten. Every step documented.</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Certified Experts</h4>
                <p className="text-sm text-gray-600">35+ years experience. IICRC certified technicians.</p>
              </div>
              <div className="text-center">
                <FileText className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Insurance Ready</h4>
                <p className="text-sm text-gray-600">Complete documentation for smooth claims.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSURANCE ASSISTANCE SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We Work Directly with Your Insurance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive Insurance Assistance - We Handle the Paperwork While You Focus on Recovery
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 rounded-xl p-6 mb-12 max-w-4xl mx-auto">
            <p className="text-gray-900 font-bold mb-2">Most Homeowners Insurance Policies Cover Water Damage Restoration</p>
            <p className="text-gray-700">We'll help you navigate the claims process and ensure you get the coverage you deserve. We work with ALL major insurance companies.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* What We Do */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <FileText className="w-8 h-8 text-blue-600" />
                What We Handle For You
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Complete Documentation</p>
                    <p className="text-sm text-gray-600">Detailed photos, moisture readings, damage assessment</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Direct Communication with Adjusters</p>
                    <p className="text-sm text-gray-600">We speak their language and provide what they need</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Detailed Estimates & Reports</p>
                    <p className="text-sm text-gray-600">Industry-standard pricing, scope of work, timeline</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Progress Updates Throughout</p>
                    <p className="text-sm text-gray-600">Keep adjuster informed at every stage</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Final Documentation</p>
                    <p className="text-sm text-gray-600">Complete restoration report with before/after proof</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Billing Coordination</p>
                    <p className="text-sm text-gray-600">Work directly with insurance on payment</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* What You Pay */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg border-2 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <DollarSign className="w-8 h-8 text-green-600" />
                Your Out-of-Pocket Cost
              </h3>
              <div className="text-center mb-6">
                <p className="text-6xl font-black text-green-600 mb-2">Just Your</p>
                <p className="text-4xl font-bold text-gray-900">Deductible</p>
                <p className="text-sm text-gray-600 mt-2">(Typically $500-$2,500 depending on policy)</p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <p className="text-gray-900 font-bold mb-4">Insurance Typically Covers:</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Emergency water extraction</li>
                  <li>✓ Structural drying equipment</li>
                  <li>✓ Antimicrobial treatment</li>
                  <li>✓ Mold prevention</li>
                  <li>✓ Content restoration (if possible)</li>
                  <li>✓ Temporary storage if needed</li>
                  <li>✓ Carpet/flooring restoration or replacement</li>
                  <li>✓ Drywall and structural repairs</li>
                </ul>
              </div>
              <div className="mt-6 bg-green-600 text-white rounded-lg p-4 text-center">
                <p className="font-bold">We bill insurance directly - you only pay your deductible</p>
              </div>
            </div>
          </div>

          {/* Common Insurance Questions */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Common Insurance Questions</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow">
                <p className="font-bold text-gray-900 mb-2">Q: Should I call my insurance first?</p>
                <p className="text-sm text-gray-700">A: No. Call us FIRST for emergency mitigation. Then contact insurance within 24 hours. Delaying mitigation to call insurance first can void your coverage.</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow">
                <p className="font-bold text-gray-900 mb-2">Q: What if my insurance denies the claim?</p>
                <p className="text-sm text-gray-700">A: We'll work with you on payment options. However, with proper documentation (which we provide), denials are rare for legitimate emergency water damage.</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow">
                <p className="font-bold text-gray-900 mb-2">Q: Do you work with all insurance companies?</p>
                <p className="text-sm text-gray-700">A: Yes. We work with ALL major insurance companies and have 35+ years experience with claims.</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow">
                <p className="font-bold text-gray-900 mb-2">Q: What if I don't have insurance?</p>
                <p className="text-sm text-gray-700">A: We offer direct payment options and financing. Emergency response is still available - we'll discuss payment during assessment.</p>
              </div>
            </div>
          </div>

          {/* Insurance CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-8 mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Let Us Handle the Insurance Headaches</h3>
            <p className="text-lg mb-6">Focus on your family and home. We'll handle the paperwork.</p>
            <a href="tel:7137302782" className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-black text-2xl px-10 py-4 rounded-lg transition-all shadow-xl">
              CALL: (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 7. PREVENTION & MITIGATION SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Water Damage Prevention & Mitigation Tips
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Prevent Future Emergencies with These Houston-Specific Tips
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Preventive Maintenance */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Wrench className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Regular Maintenance</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Inspect roof annually (before hurricane season)</li>
                <li>• Check plumbing under sinks monthly</li>
                <li>• Replace washing machine hoses every 5 years</li>
                <li>• Clean AC drip pans quarterly</li>
                <li>• Test sump pump before rainy season</li>
                <li>• Inspect water heater for leaks</li>
              </ul>
            </div>

            {/* Storm Preparation */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <CloudRain className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Storm Preparation</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Clear gutters and downspouts</li>
                <li>• Grade yard away from foundation</li>
                <li>• Install sump pump in low areas</li>
                <li>• Seal basement windows and doors</li>
                <li>• Keep sandbags ready during hurricane season</li>
                <li>• Know location of main water shutoff</li>
              </ul>
            </div>

            {/* Early Detection */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <AlertTriangle className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Early Warning Signs</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Musty odors (hidden water)</li>
                <li>• Water stains on ceilings/walls</li>
                <li>• Warped or bubbling floors</li>
                <li>• Increased water bills (hidden leak)</li>
                <li>• Soft spots in flooring</li>
                <li>• Peeling paint or wallpaper</li>
              </ul>
            </div>

            {/* HVAC Maintenance */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Wind className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">HVAC Care (Houston Critical)</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Change AC filters monthly in summer</li>
                <li>• Service AC before cooling season</li>
                <li>• Check condensation drain regularly</li>
                <li>• Install overflow pan with shutoff</li>
                <li>• Ensure proper drainage away from unit</li>
                <li>• Monitor for water around air handler</li>
              </ul>
            </div>

            {/* Plumbing Protection */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Home className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Plumbing Protection</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Install water leak detectors</li>
                <li>• Use pressure regulator if over 80 PSI</li>
                <li>• Replace old galvanized pipes</li>
                <li>• Insulate pipes in cold snaps</li>
                <li>• Install automatic water shutoff system</li>
                <li>• Don't ignore slow leaks</li>
              </ul>
            </div>

            {/* Smart Home Tech */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <Package className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Technology Solutions</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• WiFi water leak sensors</li>
                <li>• Smart water shutoff valves</li>
                <li>• Temperature/humidity monitors</li>
                <li>• Sump pump battery backup with alarm</li>
                <li>• Smart home integration</li>
                <li>• Professional monitoring services</li>
              </ul>
            </div>
          </div>

          {/* Emergency Preparedness */}
          <div className="bg-red-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">Emergency Preparedness Checklist</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-bold mb-2">Know These Locations:</p>
                <ul className="space-y-1">
                  <li>✓ Main water shutoff valve</li>
                  <li>✓ Electrical breaker panel</li>
                  <li>✓ Gas shutoff (if applicable)</li>
                  <li>✓ Sump pump location</li>
                </ul>
              </div>
              <div>
                <p className="font-bold mb-2">Keep Emergency Numbers Handy:</p>
                <ul className="space-y-1">
                  <li>✓ Our 24/7 line: (713) 730-2782</li>
                  <li>✓ Your insurance company</li>
                  <li>✓ Plumber</li>
                  <li>✓ Electrician</li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-6">
              <p className="font-bold text-lg">Save This Number NOW:</p>
              <a href="tel:7137302782" className="inline-block bg-white text-red-600 hover:bg-gray-100 font-black text-3xl px-10 py-4 rounded-lg transition-all shadow-xl mt-3">
                (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MOLD PREVENTION SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mold Prevention & Remediation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The 24-48 Hour Window is Everything - We Stop Mold Before It Starts
            </p>
          </div>

          <div className="bg-amber-100 border-4 border-amber-600 rounded-2xl p-8 mb-12 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <AlertTriangle className="w-12 h-12 text-amber-700 flex-shrink-0" />
              <div>
                <p className="text-2xl font-bold text-gray-900">MOLD GROWS IN 24-48 HOURS</p>
                <p className="text-lg text-gray-700">Once it starts, it spreads exponentially. Prevention is EVERYTHING.</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Why Mold is Dangerous */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Mold is Dangerous</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Respiratory Issues</p>
                    <p className="text-sm text-gray-700">Coughing, wheezing, asthma attacks, difficulty breathing</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Allergic Reactions</p>
                    <p className="text-sm text-gray-700">Sneezing, runny nose, red eyes, skin rashes</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Compromised Immune Systems</p>
                    <p className="text-sm text-gray-700">Children, elderly, and immunocompromised at highest risk</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Structural Damage</p>
                    <p className="text-sm text-gray-700">Mold feeds on organic materials, destroying drywall, wood, carpet</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Property Value Loss</p>
                    <p className="text-sm text-gray-700">Mold history can reduce home value by 10-30%</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Our Mold Prevention Protocol */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mold Prevention Protocol</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Immediate Water Removal</p>
                    <p className="text-sm text-gray-700">Within 2 hours - before mold can start</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Rapid Structural Drying</p>
                    <p className="text-sm text-gray-700">Industrial equipment dries materials to safe levels</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Antimicrobial Application</p>
                    <p className="text-sm text-gray-700">EPA-approved treatments prevent mold growth</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">HEPA Air Filtration</p>
                    <p className="text-sm text-gray-700">Remove airborne spores from environment</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Humidity Control</p>
                    <p className="text-sm text-gray-700">Maintain below 60% to prevent growth</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Daily Monitoring</p>
                    <p className="text-sm text-gray-700">Track progress until complete dryness verified</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Houston Mold Challenges */}
          <div className="bg-blue-50 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">Houston's Unique Mold Challenges</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <ThermometerSun className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">High Humidity</h4>
                <p className="text-sm text-gray-700">Houston averages 75% humidity year-round - perfect for mold growth</p>
              </div>
              <div className="text-center">
                <CloudRain className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Frequent Rain</h4>
                <p className="text-sm text-gray-700">50+ inches annually creates constant moisture risks</p>
              </div>
              <div className="text-center">
                <Wind className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Year-Round AC</h4>
                <p className="text-sm text-gray-700">AC condensation provides continuous moisture source</p>
              </div>
            </div>
            <div className="bg-amber-600 text-white rounded-lg p-4 mt-6 text-center">
              <p className="font-bold">Houston's climate means mold can develop FASTER than the national 24-48 hour window. Immediate response is critical.</p>
            </div>
          </div>

          {/* Mold Remediation (If Already Present) */}
          <div className="bg-gray-900 text-white rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">If Mold is Already Present</h3>
            <p className="text-center mb-8">If you see or smell mold, professional remediation is required. DIY attempts often make it worse.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-bold mb-2">1. Containment</p>
                <p className="text-gray-300">Seal affected areas to prevent spore spread</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-bold mb-2">2. Removal</p>
                <p className="text-gray-300">Contaminated materials safely removed and disposed</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-bold mb-2">3. Treatment</p>
                <p className="text-gray-300">Antimicrobial application to all surfaces</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="font-bold mb-2">4. Verification</p>
                <p className="text-gray-300">Air quality testing confirms clearance</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <a href="tel:7137302782" className="inline-block bg-white text-gray-900 hover:bg-gray-100 font-black text-2xl px-10 py-4 rounded-lg transition-all shadow-xl">
                MOLD EMERGENCY: (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. EQUIPMENT & TECHNOLOGY SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              TRUCK POWERED Industrial Equipment
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional-Grade Technology - 3x More Powerful Than Portable Equipment
            </p>
          </div>

          <div className="bg-red-600 text-white rounded-2xl p-6 mb-12 max-w-4xl mx-auto text-center">
            <p className="text-2xl font-bold mb-2">Why "TRUCK POWERED" Matters</p>
            <p className="text-lg">Our truck-mounted extractors pull 3x more water and dry 2x faster than portable units. In emergencies, speed = mold prevention.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Truck-Mounted Extraction */}
            <div className="bg-white rounded-xl p-6 shadow-xl border-2 border-blue-500">
              <div className="bg-blue-600 text-white rounded-lg p-4 mb-4">
                <Droplet className="w-10 h-10 mx-auto mb-2" />
                <p className="font-bold text-center">TRUCK POWERED</p>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Water Extraction System</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Truck-mounted 100+ HP vacuum</li>
                <li>• 3x extraction power vs portable</li>
                <li>• Removes water from deep in carpet padding</li>
                <li>• Extracts from upholstery and furniture</li>
                <li>• Handles massive water volumes</li>
                <li>• Continuous operation - never needs emptying</li>
              </ul>
              <div className="mt-4 bg-green-50 rounded-lg p-3">
                <p className="text-sm font-bold text-green-900">Result: 50-70% faster water removal = better mold prevention</p>
              </div>
            </div>

            {/* Commercial Dehumidifiers */}
            <div className="bg-white rounded-xl p-6 shadow-xl">
              <Wind className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Commercial Dehumidifiers</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• LGR (Low Grain Refrigerant) technology</li>
                <li>• Remove 100+ pints per day</li>
                <li>• Reduce humidity to &lt;60%</li>
                <li>• Multiple units for large areas</li>
                <li>• Auto-drain systems</li>
                <li>• Run 24/7 until complete</li>
              </ul>
              <div className="mt-4 bg-blue-50 rounded-lg p-3">
                <p className="text-sm font-bold text-blue-900">Consumer units: 30-50 pints/day. Ours: 100+ pints/day.</p>
              </div>
            </div>

            {/* High-Velocity Air Movers */}
            <div className="bg-white rounded-xl p-6 shadow-xl">
              <Zap className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">High-Velocity Air Movers</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Industrial airflow (2500+ CFM)</li>
                <li>• Strategic placement for max efficiency</li>
                <li>• Direct airflow into walls and floors</li>
                <li>• Low-profile for under furniture</li>
                <li>• Energy-efficient operation</li>
                <li>• Multiple units create airflow patterns</li>
              </ul>
              <div className="mt-4 bg-blue-50 rounded-lg p-3">
                <p className="text-sm font-bold text-blue-900">Proper airflow can reduce drying time by 50%</p>
              </div>
            </div>

            {/* Thermal Imaging */}
            <div className="bg-white rounded-xl p-6 shadow-xl">
              <Camera className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Thermal Imaging Cameras</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• FLIR thermal imaging technology</li>
                <li>• Detect moisture hidden in walls</li>
                <li>• Identify wet areas behind surfaces</li>
                <li>• Track drying progress visually</li>
                <li>• Document for insurance</li>
                <li>• Find hidden leaks</li>
              </ul>
              <div className="mt-4 bg-purple-50 rounded-lg p-3">
                <p className="text-sm font-bold text-purple-900">See the invisible - find moisture before it becomes mold</p>
              </div>
            </div>

            {/* Moisture Meters */}
            <div className="bg-white rounded-xl p-6 shadow-xl">
              <Target className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Professional Moisture Meters</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Penetrating and non-penetrating</li>
                <li>• Measure moisture content accurately</li>
                <li>• Daily readings track progress</li>
                <li>• Verify dryness before completion</li>
                <li>• Document for insurance</li>
                <li>• Industry-standard readings</li>
              </ul>
              <div className="mt-4 bg-cyan-50 rounded-lg p-3">
                <p className="text-sm font-bold text-cyan-900">Precision measurement ensures complete dryness</p>
              </div>
            </div>

            {/* HEPA Air Scrubbers */}
            <div className="bg-white rounded-xl p-6 shadow-xl">
              <Shield className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">HEPA Air Scrubbers</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Hospital-grade HEPA filtration</li>
                <li>• Remove 99.97% of airborne particles</li>
                <li>• Capture mold spores, bacteria</li>
                <li>• Essential for Category 2 & 3 water</li>
                <li>• Improve indoor air quality</li>
                <li>• Protect occupants during restoration</li>
              </ul>
              <div className="mt-4 bg-amber-50 rounded-lg p-3">
                <p className="text-sm font-bold text-amber-900">Critical for contaminated water situations</p>
              </div>
            </div>
          </div>

          {/* Why Professional Equipment Matters */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Why Professional Equipment Matters</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Faster Drying = Mold Prevention</h4>
                <p className="text-sm text-gray-700">Stay within the critical 24-48 hour window</p>
              </div>
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Lower Total Cost</h4>
                <p className="text-sm text-gray-700">Fast response prevents expensive secondary damage</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Complete Restoration</h4>
                <p className="text-sm text-gray-700">Professional equipment ensures thorough drying</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PRICING & PROCESS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Pricing & Payment Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent, Assessment-Based Pricing - Most Jobs Covered by Insurance
            </p>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-8 mb-12 max-w-4xl mx-auto text-center">
            <p className="text-2xl font-bold mb-2">Emergency Response is FREE</p>
            <p className="text-lg">No charge for dispatch, assessment, or estimate. You only pay if you proceed with restoration.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Category 1 Pricing */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-500">
              <div className="text-center mb-4">
                <Droplet className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-gray-900">Category 1</h3>
                <p className="text-sm text-gray-600">Clean Water</p>
              </div>
              <div className="text-center mb-4">
                <p className="text-4xl font-black text-blue-600">$2K - $8K</p>
                <p className="text-xs text-gray-500 mt-1">Typical range</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ Water extraction</li>
                <li>✓ Structural drying (3-5 days)</li>
                <li>✓ Dehumidification</li>
                <li>✓ Moisture monitoring</li>
                <li>✓ Basic antimicrobial</li>
              </ul>
              <p className="text-xs text-gray-600 italic">Usually covered by insurance minus deductible</p>
            </div>

            {/* Category 2 Pricing */}
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-6 border-2 border-yellow-500">
              <div className="text-center mb-4">
                <AlertTriangle className="w-12 h-12 text-yellow-600 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-gray-900">Category 2</h3>
                <p className="text-sm text-gray-600">Gray Water</p>
              </div>
              <div className="text-center mb-4">
                <p className="text-4xl font-black text-yellow-600">$4K - $12K</p>
                <p className="text-xs text-gray-500 mt-1">Typical range</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ All Category 1 services PLUS:</li>
                <li>✓ Extensive antimicrobial treatment</li>
                <li>✓ Carpet padding removal</li>
                <li>✓ HEPA air scrubbing</li>
                <li>✓ PPE and safety protocols</li>
              </ul>
              <p className="text-xs text-gray-600 italic">Usually covered by insurance minus deductible</p>
            </div>

            {/* Category 3 Pricing */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-600">
              <div className="text-center mb-4">
                <Flame className="w-12 h-12 text-red-600 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-gray-900">Category 3</h3>
                <p className="text-sm text-gray-600">Black Water</p>
              </div>
              <div className="text-center mb-4">
                <p className="text-4xl font-black text-red-600">$7K - $30K+</p>
                <p className="text-xs text-gray-500 mt-1">Typical range</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>✓ All Category 2 services PLUS:</li>
                <li>✓ Hazmat protocols</li>
                <li>✓ Material removal & disposal</li>
                <li>✓ Extensive structural work</li>
                <li>✓ Air quality testing</li>
              </ul>
              <p className="text-xs text-gray-600 italic">Usually covered by insurance minus deductible</p>
            </div>
          </div>

          {/* Payment Process */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">How Payment Works</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">1</div>
                <h4 className="font-bold text-gray-900 mb-2">Free Assessment</h4>
                <p className="text-sm text-gray-700">We arrive, assess damage, provide detailed estimate</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">2</div>
                <h4 className="font-bold text-gray-900 mb-2">Authorization</h4>
                <p className="text-sm text-gray-700">You approve work. We help contact insurance</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">3</div>
                <h4 className="font-bold text-gray-900 mb-2">Emergency Work</h4>
                <p className="text-sm text-gray-700">We begin immediately. Bill insurance directly</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">4</div>
                <h4 className="font-bold text-gray-900 mb-2">Deductible Only</h4>
                <p className="text-sm text-gray-700">You pay your deductible. Insurance covers the rest</p>
              </div>
            </div>
          </div>

          {/* Financing Options */}
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">What if I Don't Have Insurance?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Payment Options Available:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Financing available (payment plans)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Credit card accepted</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Check or cash</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Payment plans for qualified customers</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Don't Delay for Payment Concerns:</h4>
                <p className="text-gray-700 mb-3">The cost of delay far exceeds the cost of immediate response. Waiting can increase costs by 3-5x.</p>
                <p className="text-gray-700">Call us. We'll work with you to find a solution. Your home and family's safety comes first.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. EMERGENCY FAQ SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Water Damage FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Quick Answers to Urgent Questions
            </p>
          </div>

          <div className="space-y-4">
            {/* FAQ Items */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How quickly can you respond?</h3>
              <p className="text-gray-700">Our average response time is under 2 hours. We dispatch the nearest crew immediately upon your call. We're available 24/7/365 - including holidays.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Should I try to remove the water myself first?</h3>
              <p className="text-gray-700">You can remove small amounts of standing water with towels/mops if safe, but don't delay calling us. Our truck-powered equipment extracts 3x more water than any household method. The faster we extract, the better your mold prevention.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Will my homeowners insurance cover this?</h3>
              <p className="text-gray-700">Most homeowners insurance policies cover sudden and accidental water damage (burst pipes, appliance failures, storm damage). We work directly with your insurance company and handle all documentation. You typically only pay your deductible.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long does water damage restoration take?</h3>
              <p className="text-gray-700">Category 1 (clean water): 3-5 days. Category 2 (gray water): 4-7 days. Category 3 (black water): 5-10+ days. Timeline depends on extent, category, and response time. Faster response = shorter timeline.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can I stay in my home during restoration?</h3>
              <p className="text-gray-700">For Category 1 clean water, usually yes if affected area is isolated. For Category 2 & 3, temporary relocation may be recommended for health and safety. We'll assess during inspection.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">What about my belongings and furniture?</h3>
              <p className="text-gray-700">We move and protect unaffected items. Affected contents are assessed for restoration possibility. Many items can be saved with immediate response. We document everything for insurance.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How do you prevent mold?</h3>
              <p className="text-gray-700">Mold prevention is ALL about speed. We extract water within 2 hours, rapidly dry with industrial equipment, apply antimicrobial treatments, and monitor daily. The 24-48 hour window is critical - that's why we respond so fast.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Do you handle repairs too (drywall, flooring, etc.)?</h3>
              <p className="text-gray-700">Yes! We coordinate complete restoration including drywall replacement, flooring, painting, etc. One company, complete restoration from start to finish.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">What's the difference between your service and a restoration company?</h3>
              <p className="text-gray-700">We ARE a full restoration company with 35+ years experience. We specialize in emergency water damage with truck-powered equipment, 24/7 availability, and complete insurance coordination.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">I have more questions. Can I speak to someone?</h3>
              <p className="text-gray-700 mb-3">Absolutely. Our team is standing by 24/7 to answer questions - even if you're not sure you need emergency service yet.</p>
              <a href="tel:7137302782" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold">
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 12. EMERGENCY TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Emergency Stories - Houston Homeowners
            </h2>
            <p className="text-xl text-gray-600">
              When Disaster Strikes, Response Time Makes All the Difference
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 - Hurricane Harvey */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-lg border-l-4 border-blue-600">
              <div className="flex items-start gap-4 mb-4">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
              </div>
              <p className="text-gray-700 italic mb-4 text-lg">
                "Hurricane Harvey flooded our entire first floor - 3 feet of water. Dirt Free arrived within 90 minutes of my call. They worked around the clock for 5 days straight. NO mold, everything saved except carpet padding. The insurance company said it was the best documentation they'd ever seen. These guys are miracle workers."
              </p>
              <p className="font-bold text-gray-900">- Sarah M., Katy, TX</p>
              <p className="text-sm text-gray-600">Hurricane Harvey Flooding - Category 3</p>
            </div>

            {/* Testimonial 2 - Burst Pipe */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg border-l-4 border-green-600">
              <div className="flex items-start gap-4 mb-4">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
              </div>
              <p className="text-gray-700 italic mb-4 text-lg">
                "Pipe burst in our attic at 2 AM. Water pouring through ceiling. Called Dirt Free and they answered immediately - not a recording, a real person. Crew arrived in 75 minutes. By 6 AM the water was extracted and equipment running. Zero mold. Saved my hardwood floors. Can't thank them enough."
              </p>
              <p className="font-bold text-gray-900">- Michael R., The Woodlands</p>
              <p className="text-sm text-gray-600">Burst Pipe - Category 1</p>
            </div>

            {/* Testimonial 3 - Sewage Backup */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-8 shadow-lg border-l-4 border-amber-600">
              <div className="flex items-start gap-4 mb-4">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
              </div>
              <p className="text-gray-700 italic mb-4 text-lg">
                "Sewage backup during heavy rain - absolutely nightmare scenario. Dirt Free treated it like the biohazard emergency it was. Full hazmat protocols, contaminated materials removed safely, antimicrobial treatment everywhere. Air quality tested clean. They knew exactly what to do and made a traumatic situation manageable."
              </p>
              <p className="font-bold text-gray-900">- Jennifer L., Sugar Land</p>
              <p className="text-sm text-gray-600">Sewage Backup - Category 3</p>
            </div>

            {/* Testimonial 4 - Insurance Help */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 shadow-lg border-l-4 border-purple-600">
              <div className="flex items-start gap-4 mb-4">
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500 flex-shrink-0" />
              </div>
              <p className="text-gray-700 italic mb-4 text-lg">
                "The insurance process alone was worth hiring Dirt Free. They documented EVERYTHING, communicated directly with the adjuster, and handled all the paperwork. I just paid my $1,000 deductible. Insurance covered the other $8,500. I didn't have to fight with anyone or chase paperwork. Incredible service."
              </p>
              <p className="font-bold text-gray-900">- Robert & Linda T., Houston</p>
              <p className="text-sm text-gray-600">Washing Machine Overflow - Category 2</p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-8 mt-12 text-center">
            <p className="text-2xl font-bold mb-4">Join Hundreds of Satisfied Houston Homeowners</p>
            <p className="text-lg mb-6">Don't wait. Every minute increases damage and cost.</p>
            <a href="tel:7137302782" className="inline-block bg-white text-green-600 hover:bg-gray-100 font-black text-3xl px-12 py-5 rounded-xl transition-all shadow-xl">
              CALL NOW: (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 13. SERVICE AREAS SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              24/7 Emergency Water Damage Service - Greater Houston
            </h2>
            <p className="text-xl text-gray-600">
              Fast Response Times Across All Houston Metro Areas
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 mb-12 shadow-xl max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-lg font-semibold text-gray-900 mb-2">Average Emergency Response Time:</p>
                <p className="text-5xl font-black text-blue-600">Under 2 Hours</p>
                <p className="text-sm text-gray-600 mt-2">Often faster depending on your location</p>
              </div>
              <a href="tel:7137302782" className="bg-red-600 hover:bg-red-700 text-white font-black text-2xl px-10 py-5 rounded-lg transition-all shadow-xl">
                CALL NOW
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Houston */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Houston</h3>
              <p className="text-gray-600 text-sm mb-3">Downtown, Midtown, Heights, Montrose, Museum District, Medical Center</p>
              <p className="text-sm font-semibold text-blue-600">Response: 60-90 min average</p>
            </div>

            {/* Katy */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Katy</h3>
              <p className="text-gray-600 text-sm mb-3">Including Cinco Ranch, Grand Lakes, Fulshear</p>
              <p className="text-sm font-semibold text-blue-600">Response: 45-75 min average</p>
            </div>

            {/* Sugar Land */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sugar Land</h3>
              <p className="text-gray-600 text-sm mb-3">Including Missouri City, Stafford, Fort Bend</p>
              <p className="text-sm font-semibold text-blue-600">Response: 45-75 min average</p>
            </div>

            {/* Cypress */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cypress</h3>
              <p className="text-gray-600 text-sm mb-3">Including Bridgeland, Towne Lake, Fairfield</p>
              <p className="text-sm font-semibold text-blue-600">Response: 50-80 min average</p>
            </div>

            {/* The Woodlands */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">The Woodlands</h3>
              <p className="text-gray-600 text-sm mb-3">Including Shenandoah, Oak Ridge North, Magnolia</p>
              <p className="text-sm font-semibold text-blue-600">Response: 60-90 min average</p>
            </div>

            {/* Pearland */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pearland</h3>
              <p className="text-gray-600 text-sm mb-3">Including Friendswood, Manvel, Alvin</p>
              <p className="text-sm font-semibold text-blue-600">Response: 55-85 min average</p>
            </div>

            {/* Spring */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Spring</h3>
              <p className="text-gray-600 text-sm mb-3">Including Klein, Champions, Gleannloch Farms</p>
              <p className="text-sm font-semibold text-blue-600">Response: 55-85 min average</p>
            </div>

            {/* Tomball */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <MapPin className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tomball</h3>
              <p className="text-gray-600 text-sm mb-3">Including Magnolia, Hockley, Waller</p>
              <p className="text-sm font-semibold text-blue-600">Response: 60-90 min average</p>
            </div>
          </div>

          {/* Additional Areas */}
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">We Also Serve</h3>
            <div className="grid md:grid-cols-3 gap-4 text-center text-gray-700">
              <div>Bellaire</div>
              <div>West University</div>
              <div>Humble</div>
              <div>Kingwood</div>
              <div>Pasadena</div>
              <div>League City</div>
              <div>Baytown</div>
              <div>Richmond</div>
              <div>Rosenberg</div>
              <div>Conroe</div>
              <div>Jersey Village</div>
              <div>Memorial</div>
            </div>
            <p className="text-center mt-6 text-gray-600">Don't see your area? Call us anyway - we may still be able to help!</p>
          </div>
        </div>
      </section>

      {/* 14. FINAL EMERGENCY CTA SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AlertTriangle className="w-20 h-20 mx-auto mb-6 animate-pulse" />

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            DON'T WAIT ANOTHER MINUTE
          </h2>

          <p className="text-2xl md:text-3xl font-bold mb-4">
            Every Second Counts in a Water Emergency
          </p>

          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            The difference between a $5,000 repair and a $30,000+ disaster is how fast you act.
            Mold starts growing in 24-48 hours. We can be there in under 2 hours.
          </p>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-3xl mx-auto">
            <p className="text-2xl font-bold mb-6">CALL NOW - 24/7/365</p>
            <a
              href="tel:7137302782"
              className="inline-block bg-white text-red-600 hover:bg-gray-100 font-black text-5xl md:text-6xl px-12 md:px-16 py-6 md:py-8 rounded-2xl transition-all shadow-2xl mb-6 border-4 border-white"
            >
              (713) 730-2782
            </a>
            <p className="text-lg">Or text for immediate callback</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Clock className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-xl mb-2">Response Under 2 Hours</p>
              <p className="text-sm">Often faster - we dispatch immediately</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Shield className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-xl mb-2">Insurance Coordination</p>
              <p className="text-sm">You pay deductible - we handle the rest</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Award className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-xl mb-2">35+ Years Experience</p>
              <p className="text-sm">Certified, licensed, trusted experts</p>
            </div>
          </div>

          <div className="bg-gray-900 text-white rounded-2xl p-8 max-w-3xl mx-auto">
            <p className="text-2xl font-bold mb-4">Your Home. Your Family. Your Investment.</p>
            <p className="text-xl mb-6">
              Don't let water damage turn into a mold catastrophe. Professional help is just one phone call away.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-black text-3xl px-12 py-6 rounded-xl transition-all shadow-xl"
            >
              <Phone className="w-8 h-8" />
              CALL: (713) 730-2782
            </a>
          </div>

          <p className="text-lg mt-8 opacity-90">
            Available 24 Hours • 7 Days a Week • 365 Days a Year • No Holidays • Real People Answer
          </p>
        </div>
      </section>
    </div>
  )
}
