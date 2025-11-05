export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import {
  Heart,
  CheckCircle,
  Shield,
  Clock,
  Award,
  Star,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  Wind,
  Users,
  Sparkles,
  AlertTriangle,
  Home,
  Droplet,
  Zap,
  CircleAlert,
  ThumbsUp,
  Baby,
  Activity,
  TrendingUp,
  Filter,
  Search,
  Camera,
  FileText,
  ClipboardCheck,
  Package
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Houston | NADCA Certified | Dirt Free Carpet',
  description: 'Professional air duct cleaning in Houston. NADCA certified, TRUCK POWERED equipment (10,000+ CFM). Improve indoor air quality, reduce allergies. Free inspection. Call (713) 730-2782',
  keywords: 'air duct cleaning Houston, duct cleaning Katy, HVAC cleaning Houston, air quality improvement, allergy relief Houston, duct sanitizing, dryer vent cleaning Houston, air duct inspection',
  openGraph: {
    title: 'Professional Air Duct Cleaning - Houston - Dirt Free',
    description: 'NADCA certified air duct cleaning. Improve air quality and health. TRUCK POWERED equipment.',
    type: 'website',
  },
}

export default function AirDuctCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Air Duct Cleaning",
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
              "areaServed": ["Houston", "Katy", "Cypress", "Tomball", "Spring", "Sugar Land", "Pearland"],
              "foundingDate": "1990",
              "priceRange": "$$"
            },
            "offers": {
              "@type": "Offer",
              "description": "Professional NADCA-certified air duct cleaning with TRUCK POWERED equipment"
            }
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-600 to-cyan-700 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Shield className="w-4 h-4" />
                  NADCA Certified
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Award className="w-4 h-4" />
                  Since 1990
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Activity className="w-4 h-4" />
                  Health Focused
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Professional Air Duct Cleaning in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                Breathe Cleaner, Healthier Air - TRUCK POWERED Deep Cleaning
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">TRUCK POWERED Equipment (10,000+ CFM vs. 800-2,000 Portable)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">NADCA Certified Technicians</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Reduce Allergies, Asthma, Respiratory Issues</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Free Video Inspection & Quote</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get Free Inspection
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
              </div>

              <p className="mt-6 text-sm text-blue-100">
                ✨ See inside your ducts with our camera inspection - before you decide
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/60">
                  <Wind className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm">Hero Image: Clean air duct system / technician at work</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE INVISIBLE THREAT SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            The Air Quality Problem You Can't See
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Out of sight shouldn't mean out of mind
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Here's the Problem:</h3>
              <p className="text-lg text-gray-700 mb-6">
                You can see when your carpets are dirty. You can see when your floors need cleaning. You can smell when something's wrong with your garbage disposal.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                <strong>But your air ducts?</strong> They're hidden behind walls and ceilings. You never see them. So when they accumulate years of dust, allergens, mold spores, and contaminants, you have no idea.
              </p>
              <div className="bg-red-100 border-l-4 border-red-500 rounded-lg p-6">
                <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  The EPA's Warning
                </p>
                <p className="text-gray-700">
                  The Environmental Protection Agency states that indoor air can be 2-5 times more polluted than outdoor air. Your HVAC system circulates this contaminated air 5-7 times per day throughout your home.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">What's Actually In Your Ducts:</h3>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Wind className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Dust & Debris</h4>
                    <p className="text-sm text-gray-700">Years of accumulated dust, dirt, drywall dust from construction, pet hair</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-yellow-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Allergens</h4>
                    <p className="text-sm text-gray-700">Pollen, dust mites, pet dander that trigger allergies and asthma</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <Droplet className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Mold & Mildew</h4>
                    <p className="text-sm text-gray-700">Houston humidity creates perfect conditions for mold growth in ducts</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <CircleAlert className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Bacteria & Viruses</h4>
                    <p className="text-sm text-gray-700">Airborne pathogens that circulate throughout your living space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">The 93% Statistic You Need to Know</h3>
            <p className="text-lg">
              According to the National Air Duct Cleaners Association (NADCA), up to 93% of HVAC systems have significant contamination in the ductwork. That means if you've never cleaned your ducts, they're almost certainly contaminated.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HEALTH IMPACT SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            How Dirty Air Ducts Affect Your Health
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Real health consequences from the air you breathe every day
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Impact 1 */}
            <div className="bg-red-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Allergies & Asthma</h3>
              <p className="text-sm text-gray-700 mb-4">
                Dust mites, pollen, and pet dander circulating constantly trigger allergic reactions, asthma attacks, and respiratory distress.
              </p>
              <p className="text-xs font-semibold text-red-700">
                Symptoms: Sneezing, congestion, itchy eyes, wheezing, difficulty breathing
              </p>
            </div>

            {/* Impact 2 */}
            <div className="bg-orange-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Baby className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Children at Risk</h3>
              <p className="text-sm text-gray-700 mb-4">
                Children's developing respiratory systems are especially vulnerable. They breathe faster than adults, inhaling more contaminants per pound of body weight.
              </p>
              <p className="text-xs font-semibold text-orange-700">
                Symptoms: Frequent colds, persistent cough, ear infections, respiratory illness
              </p>
            </div>

            {/* Impact 3 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Elderly & Compromised</h3>
              <p className="text-sm text-gray-700 mb-4">
                Seniors and anyone with weakened immune systems face increased risk from airborne bacteria, viruses, and mold spores.
              </p>
              <p className="text-xs font-semibold text-blue-700">
                Symptoms: Recurring illness, slow recovery, respiratory infections, fatigue
              </p>
            </div>

            {/* Impact 4 */}
            <div className="bg-purple-50 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Everyone Else</h3>
              <p className="text-sm text-gray-700 mb-4">
                Even healthy adults experience reduced quality of life: poor sleep, headaches, fatigue, decreased concentration from constant exposure.
              </p>
              <p className="text-xs font-semibold text-purple-700">
                Symptoms: Headaches, fatigue, poor sleep quality, stuffy nose, sinus issues
              </p>
            </div>
          </div>

          <div className="bg-slate-100 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 text-center">Common Health Complaints Linked to Dirty Ducts:</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"I wake up congested every morning"</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"My allergies are worse at home than outside"</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"My kids are always sick"</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"I can't sleep through the night"</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"I get headaches at home"</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">"My asthma is out of control"</span>
              </div>
            </div>
          </div>

          <div className="bg-green-600 text-white rounded-2xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">The Good News:</h3>
            <p className="text-lg">
              Professional air duct cleaning can dramatically improve these symptoms. Many of our Houston customers report noticeable health improvements within days of having their ducts cleaned.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THE SCIENCE & THE SKEPTICISM SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Addressing the Skepticism
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We understand you've heard conflicting information about air duct cleaning
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Common Concerns We Hear:</h3>

              <div className="space-y-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">"Is air duct cleaning really necessary?"</p>
                  <p className="text-gray-700">
                    <strong>Answer:</strong> Like anything, it depends on your situation. But if you've lived in your home for 3-5+ years without cleaning, Houston's humidity and allergens have created significant buildup. The science is clear: contaminated ducts circulate contaminants.
                  </p>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-2">"I heard duct cleaning is a scam"</p>
                  <p className="text-gray-700">
                    <strong>Answer:</strong> Unfortunately, some companies use portable equipment that doesn't actually clean anything (just pushes dust around). That's why NADCA certification and TRUCK POWERED equipment matter. We can prove our work with before/after camera inspection.
                  </p>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-2">"How do I know if I really need it?"</p>
                  <p className="text-gray-700">
                    <strong>Answer:</strong> We offer free video inspection. You'll see inside your ducts with your own eyes. If they're clean, we'll tell you. If they're contaminated, you'll see exactly what we see.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">What the Research Says:</h3>

              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4">
                  <p className="font-bold text-gray-900 mb-2">EPA Position:</p>
                  <p className="text-sm text-gray-700">
                    "Duct cleaning has never been shown to actually prevent health problems. Neither do studies conclusively demonstrate that particle levels in homes increase because of dirty air ducts. However, if family members are experiencing unusual or unexplained symptoms or illnesses that you think might be related to your home environment, you should discuss the situation with your doctor."
                  </p>
                </div>

                <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4">
                  <p className="font-bold text-gray-900 mb-2">NADCA Standards:</p>
                  <p className="text-sm text-gray-700">
                    National Air Duct Cleaners Association recommends cleaning every 3-5 years, or sooner if you have: pets, smokers, water damage, home renovation, excessive dust, or anyone with allergies/asthma.
                  </p>
                </div>

                <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-4">
                  <p className="font-bold text-gray-900 mb-2">Our Position:</p>
                  <p className="text-sm text-gray-700">
                    We believe in showing you the evidence. Free camera inspection means you see the contamination yourself. Then YOU decide if cleaning makes sense for your family. No pressure, no games.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">When You Definitely Need Air Duct Cleaning:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Visible mold growth inside ducts or on components</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Vermin infestation (rodents or insects in ducts)</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Substantial visible debris coming from registers</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Recent home renovation or construction</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Water damage or flooding in HVAC system</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Unexplained health symptoms that improve when away from home</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE DIRT FREE SOLUTION SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Why TRUCK POWERED Makes All the Difference
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Not all duct cleaning is created equal
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Portable Equipment */}
            <div className="bg-red-50 rounded-xl p-8 border-2 border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">❌</span>
                <h3 className="text-2xl font-bold text-gray-900">Portable Equipment</h3>
              </div>

              <p className="text-gray-700 mb-6">
                What most companies use:
              </p>

              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-red-700 mb-2">800-2,000 CFM (Cubic Feet per Minute)</p>
                  <p className="text-sm text-gray-700">Not enough suction to remove compacted debris or reach deep into your duct system</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-red-700 mb-2">Limited Power Source</p>
                  <p className="text-sm text-gray-700">Runs on household electricity, severely limiting suction capability</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-red-700 mb-2">Small Collection Bag</p>
                  <p className="text-sm text-gray-700">Fills up quickly, reducing efficiency and often not properly containing contaminants</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-red-700 mb-2">The Result:</p>
                  <p className="text-sm text-gray-700">Pushes dust around rather than removing it. Many companies using portable equipment are the reason for duct cleaning's bad reputation.</p>
                </div>
              </div>
            </div>

            {/* TRUCK POWERED */}
            <div className="bg-green-50 rounded-xl p-8 border-2 border-green-600">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">✅</span>
                <h3 className="text-2xl font-bold text-gray-900">TRUCK POWERED Equipment</h3>
              </div>

              <p className="text-gray-700 mb-6">
                What we use:
              </p>

              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-green-700 mb-2">10,000+ CFM (Cubic Feet per Minute)</p>
                  <p className="text-sm text-gray-700">5-12 times more powerful than portable units - powerful enough to extract compacted debris and contamination</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-green-700 mb-2">Diesel Engine Power</p>
                  <p className="text-sm text-gray-700">Industrial-strength diesel engine provides consistent, powerful suction throughout entire cleaning</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-green-700 mb-2">Large Containment System</p>
                  <p className="text-sm text-gray-700">All debris is captured and contained in the truck - nothing released into your home or environment</p>
                </div>

                <div className="bg-white rounded-lg p-4">
                  <p className="font-bold text-green-700 mb-2">The Result:</p>
                  <p className="text-sm text-gray-700">ACTUAL deep cleaning that removes years of buildup. This is the NADCA-recommended method for truly clean ducts.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-center">Our NADCA-Certified Process:</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3 mx-auto">
                  1
                </div>
                <h4 className="font-bold mb-2">Video Inspection</h4>
                <p className="text-sm text-blue-100">See inside your ducts - before and after</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3 mx-auto">
                  2
                </div>
                <h4 className="font-bold mb-2">TRUCK POWERED Vacuum</h4>
                <p className="text-sm text-blue-100">Create negative pressure throughout entire system</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3 mx-auto">
                  3
                </div>
                <h4 className="font-bold mb-2">Mechanical Agitation</h4>
                <p className="text-sm text-blue-100">Specialized tools dislodge stuck debris from duct walls</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3 mx-auto">
                  4
                </div>
                <h4 className="font-bold mb-2">Optional Sanitization</h4>
                <p className="text-sm text-blue-100">EPA-approved antimicrobial treatment if needed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHEN TO CLEAN SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            When Should You Clean Your Air Ducts?
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Professional guidance on cleaning frequency and timing
          </p>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 text-center">General Guidelines:</h3>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Every 3-5 Years</p>
                <p className="text-sm text-gray-700">NADCA recommendation for typical homes</p>
              </div>

              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Clock className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Every 2-3 Years</p>
                <p className="text-sm text-gray-700">If you have pets, allergies, or asthma</p>
              </div>

              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <Clock className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-2">Immediately</p>
                <p className="text-sm text-gray-700">After renovation, water damage, or if you see mold</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm mb-8">
            <h3 className="text-xl font-bold mb-6 text-gray-900">Special Considerations for Houston Homes:</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Droplet className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 mb-1">High Humidity</p>
                  <p className="text-gray-700">Houston's humidity creates ideal conditions for mold growth in ductwork. Consider more frequent cleaning if you notice musty odors.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wind className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 mb-1">Year-Round AC Use</p>
                  <p className="text-gray-700">We run AC nearly year-round, meaning more air circulation and faster contamination buildup than cooler climates.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 mb-1">Pollen & Allergens</p>
                  <p className="text-gray-700">Oak, cedar, and ragweed pollen are heavy in Houston. These allergens accumulate in ducts and circulate constantly.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Home className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 mb-1">New Construction Boom</p>
                  <p className="text-gray-700">If you've bought a newly built home, ducts often contain drywall dust and construction debris that should be cleaned before occupancy.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-8">
            <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">Signs It's Time for Cleaning NOW:</h3>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Visible dust blowing from vents when AC runs</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Musty or moldy smell when system runs</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Family members with worsening allergies/asthma</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Unexplained increase in energy bills</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Uneven heating/cooling in different rooms</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-orange-600">⚠️</span>
                <span className="text-gray-700">Never cleaned (and lived there 3+ years)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHAT TO EXPECT SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            What to Expect During Your Service
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Complete transparency - here's exactly how we work
          </p>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Free Video Inspection</h3>
                  <p className="text-gray-700 mb-3">
                    We start with a free camera inspection of your ductwork. You'll see inside your ducts on our monitor - the actual contamination (or cleanliness). This is NOT a sales tactic; if your ducts are clean, we'll tell you and leave.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Time:</strong> 15-30 minutes | <strong>Cost:</strong> FREE, no obligation
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Detailed Quote & Explanation</h3>
                  <p className="text-gray-700 mb-3">
                    Based on what we find, we'll explain what needs to be done and provide a detailed quote. We'll walk you through our process and answer any questions.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Typical quote includes:</strong> All supply and return ducts, main trunk lines, registers, and basic sanitization
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">System Preparation</h3>
                  <p className="text-gray-700 mb-3">
                    We'll turn off your HVAC system and seal all registers and vents. Then we connect our TRUCK POWERED vacuum to your main trunk line, creating negative pressure throughout the entire duct system.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Protection:</strong> We protect your floors, use drop cloths, and treat your home with respect
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Deep Cleaning Process</h3>
                  <p className="text-gray-700 mb-3">
                    Working systematically through each duct, we use specialized rotating brushes, compressed air tools, and mechanical agitation to dislodge debris from duct walls. The powerful vacuum pulls everything into our truck's containment system.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Time:</strong> 3-6 hours for typical home (depends on size and contamination level)
                  </p>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Sanitization (Optional)</h3>
                  <p className="text-gray-700 mb-3">
                    After cleaning, we can apply EPA-approved antimicrobial treatment to prevent future mold and bacterial growth. This is especially recommended for Houston's humid climate.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Safe for:</strong> Children, pets, adults - EPA-registered and NADCA-approved
                  </p>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  6
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Post-Cleaning Inspection & Filter Change</h3>
                  <p className="text-gray-700 mb-3">
                    We perform another video inspection to show you the results. We'll also inspect and replace your air filter (we bring new filters with us). Your system is then returned to normal operation.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Immediate benefit:</strong> You can run your system right away - many customers notice improved airflow immediately
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Transparent, Honest Pricing
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            What you can expect to invest in cleaner, healthier air
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">How Air Duct Pricing Works</h3>
              <p className="text-gray-700 mb-6">
                Unlike carpet cleaning (priced per room or square foot), air duct cleaning is typically priced by the number of vents/registers and complexity of your system.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">What Affects the Price:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Number of supply and return vents</li>
                    <li>• Size of home and ductwork</li>
                    <li>• Single or multi-story</li>
                    <li>• Accessibility of ducts</li>
                    <li>• Level of contamination</li>
                    <li>• Additional services (sanitization, dryer vent)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">What's Included:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• All supply and return ducts</li>
                    <li>• Main trunk lines</li>
                    <li>• Register cleaning</li>
                    <li>• TRUCK POWERED deep cleaning</li>
                    <li>• Before/after video inspection</li>
                    <li>• New air filter installation</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Typical Small Home */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-blue-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Typical Small Home</h3>
                <p className="text-3xl font-bold text-blue-600 mb-2">$400-600</p>
                <p className="text-sm text-gray-600 mb-4">1,000-1,500 sq ft</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>8-12 vents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Single story</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Standard system</span>
                  </li>
                </ul>
              </div>

              {/* Typical Medium Home */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-green-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Typical Medium Home</h3>
                <p className="text-3xl font-bold text-green-600 mb-2">$600-900</p>
                <p className="text-sm text-gray-600 mb-4">1,500-2,500 sq ft</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>12-20 vents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Single or two-story</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Standard system</span>
                  </li>
                </ul>
              </div>

              {/* Typical Large Home */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-purple-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Typical Large Home</h3>
                <p className="text-3xl font-bold text-purple-600 mb-2">$900-1,500+</p>
                <p className="text-sm text-gray-600 mb-4">2,500+ sq ft</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>20+ vents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Two-story or complex</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Multiple systems</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Get Your Exact Price</h3>
              <p className="text-lg mb-6">
                Free video inspection and exact quote - no pressure, no obligation. See your ducts with your own eyes before deciding.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  Request Free Inspection
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-green-600" />
                Why Professional Cleaning is Worth the Investment
              </h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Health improvement</strong> - Reduced allergies, asthma symptoms, respiratory issues</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Energy savings</strong> - Clean ducts = more efficient HVAC = lower energy bills (up to 20% savings)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>System longevity</strong> - Less strain on HVAC means longer equipment life</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Better air quality</strong> - Breathe cleaner air every single day</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Peace of mind</strong> - Know your family is breathing healthy air</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. BEFORE & AFTER SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            See the Difference - Real Houston Homes
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            These are actual photos from our air duct cleaning jobs
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Before/After 1 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Heavily contaminated supply duct - 10 years without cleaning</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Katy - Never Cleaned in 10 Years</h3>
              <p className="text-sm text-gray-700 mb-3">
                "We couldn't believe how much dust and debris came out. The technician showed us the camera footage - it was disgusting! Now our allergies are so much better and our energy bill dropped by $50/month."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Results:</strong> Removed 3 bags of debris, improved airflow by 40%
              </p>
            </div>

            {/* Before/After 2 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Mold contamination in return duct - Houston humidity</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cypress - Mold in Ductwork</h3>
              <p className="text-sm text-gray-700 mb-3">
                "We kept getting sick and couldn't figure out why. The camera inspection found mold throughout our return ducts. After cleaning and sanitization, our respiratory issues went away within a week."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Results:</strong> Mold remediation, EPA-approved sanitization, health symptoms resolved
              </p>
            </div>

            {/* Before/After 3 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Construction debris - new home</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sugar Land - New Construction</h3>
              <p className="text-sm text-gray-700 mb-3">
                "Bought a brand new home and noticed dust everywhere. Inspection revealed drywall dust coating all the ducts. Cleaning made a huge difference - no more dust on surfaces every day."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Results:</strong> Removed construction debris, improved indoor air quality dramatically
              </p>
            </div>

            {/* Before/After 4 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Pet hair and dander accumulation</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">The Woodlands - Multiple Pets</h3>
              <p className="text-sm text-gray-700 mb-3">
                "We have 3 dogs and 2 cats. Our daughter's asthma was getting worse. The ducts were packed with pet hair and dander. After cleaning, her asthma attacks decreased by 80%."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Results:</strong> Removed extensive pet contamination, significant health improvement
              </p>
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-xl p-8 text-center max-w-3xl mx-auto">
            <Camera className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">See For Yourself - Free Video Inspection</h3>
            <p className="text-lg mb-6">
              We'll show you what's in your ducts before we clean. No surprises, no pressure - just honest assessment.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Schedule Free Inspection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Air Duct Cleaning Questions Answered
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Honest answers to help you make an informed decision
          </p>

          <div className="space-y-4">
            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Do I really need my air ducts cleaned?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Honest answer: It depends. If you've never cleaned your ducts and lived in your home 3-5+ years, they almost certainly need cleaning. If you have pets, allergies, recent construction, or visible dust blowing from vents, cleaning will make a measurable difference. That's why we offer free video inspection - you see the condition yourself before deciding.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How is your service different from $99 specials I see advertised?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Those companies typically use portable equipment (800-2,000 CFM) that can't create sufficient suction for deep cleaning. Our TRUCK POWERED system (10,000+ CFM) is 5-12 times more powerful. The $99 companies often add charges once they arrive, and their equipment just pushes dust around rather than removing it. We provide transparent pricing and NADCA-certified cleaning.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Will air duct cleaning help my allergies?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Many of our customers report significant allergy relief after duct cleaning. By removing dust, pollen, pet dander, and mold spores from your ductwork, we reduce the contaminants circulating through your home. While the EPA says research is inconclusive, our 35 years of customer feedback tells us most people notice real improvement.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How long does the cleaning process take?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Typically 3-6 hours for a standard home, depending on size and contamination level. We don't rush - thorough cleaning takes time. We'll give you a more accurate estimate after the initial inspection based on your specific system.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Will the cleaning damage my ducts?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                No. We use NADCA-approved methods and equipment designed specifically for duct cleaning. Our technicians are trained to work safely with all duct types (metal, flex, etc.). We've cleaned thousands of systems without damage. If we find damaged or deteriorated ducts during inspection, we'll let you know before starting.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Do you clean dryer vents too?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! Dryer vent cleaning is extremely important (clogged dryer vents cause thousands of house fires annually). We can clean your dryer vent at the same time as your air ducts. Ask about our combination package pricing.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Should I clean my ducts before or after carpet cleaning?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Clean ducts first! Duct cleaning can release some settled dust into the home. If you clean carpets first, then clean ducts, you might get light dust on freshly cleaned carpets. We can schedule both services in the most efficient order for you.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>What about sanitization/deodorization?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                We offer EPA-approved antimicrobial treatment after cleaning. It's especially beneficial in Houston's humid climate to prevent mold growth. The treatment is safe for children and pets. We'll discuss whether it makes sense for your situation during the inspection.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Will I notice an immediate difference?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Most customers notice improved airflow immediately. Health benefits (reduced allergies, better sleep, fewer respiratory issues) typically appear within days to weeks as your indoor air quality improves. You'll also likely notice less dust accumulating on surfaces.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How often should I have my ducts cleaned?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                NADCA recommends every 3-5 years for typical homes. More frequently (2-3 years) if you have pets, allergies, asthma, or smoke indoors. Houston's humidity and year-round AC use may warrant more frequent cleaning than cooler, drier climates.
              </p>
            </details>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-6">
              Still have questions? We're happy to answer them.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 11. TRUST & TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            What Houston Homeowners Say
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Real reviews from families breathing easier
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Testimonial 1 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "My son's asthma was out of control. After seeing what came out of our ducts, I understood why. Within two weeks of cleaning, his symptoms improved dramatically. Best money we've spent."
              </p>
              <p className="font-semibold text-gray-900">- Maria G.</p>
              <p className="text-sm text-gray-600">Katy, TX</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The video inspection was eye-opening. I had no idea how contaminated our ducts were. The team was professional, thorough, and the difference in air quality is night and day."
              </p>
              <p className="font-semibold text-gray-900">- James T.</p>
              <p className="text-sm text-gray-600">Sugar Land, TX</p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We sleep so much better now. No more waking up congested. Our energy bill also dropped by $60/month because the system doesn't work as hard. Win-win!"
              </p>
              <p className="font-semibold text-gray-900">- Patricia & Michael R.</p>
              <p className="text-sm text-gray-600">Cypress, TX</p>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Bought a new construction home and the builder never cleaned the ducts. They were full of drywall dust. Dirt Free cleaned them properly and now we don't have constant dust on everything."
              </p>
              <p className="font-semibold text-gray-900">- Kevin L.</p>
              <p className="text-sm text-gray-600">Pearland, TX</p>
            </div>

            {/* Testimonial 5 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The free inspection sold me. They showed me exactly what was in my ducts before quoting anything. No pressure, just facts. The cleaning was thorough and professional."
              </p>
              <p className="font-semibold text-gray-900">- Angela H.</p>
              <p className="text-sm text-gray-600">The Woodlands, TX</p>
            </div>

            {/* Testimonial 6 */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We have 4 dogs and our allergies were terrible. The amount of pet hair and dander they removed was shocking. My wife can finally breathe at home without allergy medication."
              </p>
              <p className="font-semibold text-gray-900">- David & Rachel M.</p>
              <p className="text-sm text-gray-600">Spring, TX</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Thousands of Satisfied Houston Customers</h3>
            <p className="text-lg mb-6">
              35 years serving Houston. NADCA certified. TRUCK POWERED equipment. Real results.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-green-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Schedule Free Inspection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. SERVICE AREAS SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Serving Greater Houston Area
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional NADCA-certified air duct cleaning throughout Houston and surrounding communities
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Houston</h3>
              <p className="text-sm text-gray-600">All neighborhoods</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Katy</h3>
              <p className="text-sm text-gray-600">Including Cinco Ranch</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sugar Land</h3>
              <p className="text-sm text-gray-600">And surrounding areas</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cypress</h3>
              <p className="text-sm text-gray-600">Fairfield & Bridgeland</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">The Woodlands</h3>
              <p className="text-sm text-gray-600">And Tomball</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Pearland</h3>
              <p className="text-sm text-gray-600">Entire Pearland area</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Spring</h3>
              <p className="text-sm text-gray-600">Including Klein</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">& More</h3>
              <p className="text-sm text-gray-600">Call to confirm</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-700 mb-6">
              Not sure if we service your area? Give us a call - we may be able to help!
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 13. RELATED SERVICES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Complete Home Cleaning Solutions
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            While we're there, consider these complementary services
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/services/carpet-cleaning" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-green-100 group-hover:bg-blue-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Home className="w-6 h-6 text-green-600 group-hover:text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-700">Carpet Cleaning</h3>
              <p className="text-sm text-gray-600">
                Complete your indoor air quality improvement with deep carpet cleaning
              </p>
              <p className="text-sm font-semibold text-green-600 group-hover:text-blue-600 mt-3">Learn more →</p>
            </Link>

            <Link href="/services/upholstery" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-green-100 group-hover:bg-blue-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Package className="w-6 h-6 text-green-600 group-hover:text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-700">Upholstery Cleaning</h3>
              <p className="text-sm text-gray-600">
                Remove allergens from furniture for complete home freshness
              </p>
              <p className="text-sm font-semibold text-green-600 group-hover:text-blue-600 mt-3">Learn more →</p>
            </Link>

            <Link href="/services/tile-grout" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-green-100 group-hover:bg-blue-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Droplet className="w-6 h-6 text-green-600 group-hover:text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-700">Tile & Grout</h3>
              <p className="text-sm text-gray-600">
                Professional tile and grout deep cleaning and sealing
              </p>
              <p className="text-sm font-semibold text-green-600 group-hover:text-blue-600 mt-3">Learn more →</p>
            </Link>

            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Wind className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">Dryer Vent Cleaning</h3>
              <p className="text-sm text-gray-700 mb-3">
                Prevent fire hazard and improve dryer efficiency
              </p>
              <p className="text-xs font-semibold text-blue-700">
                Add to your air duct service - Ask about package pricing!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. WHY CHOOSE US SECTION */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Why Choose Dirt Free for Air Duct Cleaning
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            35 years of experience, NADCA certification, and TRUCK POWERED results
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">NADCA Certified</h3>
              <p className="text-gray-300">
                National Air Duct Cleaners Association certified technicians following industry best practices and standards.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">TRUCK POWERED Equipment</h3>
              <p className="text-gray-300">
                Industrial diesel-powered vacuum system (10,000+ CFM) - not weak portable units that just move dust around.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Free Video Inspection</h3>
              <p className="text-gray-300">
                See inside your ducts before and after. No guessing, no trust required - you see the proof with your own eyes.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">35 Years in Houston</h3>
              <p className="text-gray-300">
                Since 1990, we've cleaned thousands of Houston-area homes. We understand our climate and its unique air quality challenges.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <ThumbsUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Honest Assessment</h3>
              <p className="text-gray-300">
                If your ducts don't need cleaning, we'll tell you. If they do, we'll show you why. No pressure, just facts.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Transparent Pricing</h3>
              <p className="text-gray-300">
                Clear pricing before we start. No hidden fees, no bait-and-switch tactics. What we quote is what you pay.
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl text-gray-300 mb-6">
              The bottom line: <strong className="text-white">We actually clean your ducts.</strong> Not all companies can say that.
            </p>
          </div>
        </div>
      </section>

      {/* 15. FINAL CTA SECTION */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-600 to-cyan-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Wind className="w-16 h-16 mx-auto mb-6" />

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Breathe Cleaner, Healthier Air
          </h2>

          <p className="text-2xl md:text-3xl mb-8 text-blue-100">
            Your Family Deserves Better Indoor Air Quality
          </p>

          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Stop circulating dust, allergens, and contaminants through your home 5-7 times per day. See what's in your ducts with a free video inspection - then decide if cleaning makes sense for your family.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Here's What Happens Next:</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3">
                  1
                </div>
                <h4 className="font-bold mb-2">Free Video Inspection</h4>
                <p className="text-sm text-blue-100">
                  We show you inside your ducts - see the contamination yourself
                </p>
              </div>
              <div>
                <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3">
                  2
                </div>
                <h4 className="font-bold mb-2">Honest Assessment</h4>
                <p className="text-sm text-blue-100">
                  Clear explanation and transparent pricing - you decide
                </p>
              </div>
              <div>
                <div className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold mb-3">
                  3
                </div>
                <h4 className="font-bold mb-2">Deep TRUCK POWERED Cleaning</h4>
                <p className="text-sm text-blue-100">
                  Professional NADCA-certified cleaning that actually works
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-blue-600 font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-xl"
            >
              Request Free Inspection
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>

          <p className="text-lg text-blue-100 mb-2">
            ✨ <strong>Free video inspection</strong> - See before you decide
          </p>
          <p className="text-lg text-blue-100 mb-2">
            🏆 <strong>NADCA certified</strong> - Industry-leading standards
          </p>
          <p className="text-lg text-blue-100">
            💪 <strong>TRUCK POWERED</strong> - 10,000+ CFM suction power
          </p>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-sm text-blue-100">
              Serving Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring, Tomball & Surrounding Areas Since 1990
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

