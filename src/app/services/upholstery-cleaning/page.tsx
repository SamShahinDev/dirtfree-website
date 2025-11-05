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
  Users,
  Home,
  Sofa,
  Heart,
  Sparkles,
  Clock,
  DollarSign,
  AlertTriangle,
  Droplet,
  Wind,
  Package,
  Camera,
  FileText,
  Leaf,
  Target,
  TrendingUp,
  RefreshCw,
  ChevronDown,
  Zap,
  MapPin
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Upholstery Cleaning Houston | Sofa & Furniture Cleaning | Dirt Free',
  description: 'Professional upholstery cleaning in Houston. Safe for all fabric types. Remove stains, odors, allergens from sofas, chairs & furniture. Chemical-free. Test spot guaranteed. Call (713) 730-2782',
  keywords: 'upholstery cleaning Houston, sofa cleaning Katy, furniture cleaning Houston, couch cleaning, chair cleaning Cypress, microfiber cleaning, fabric protection Houston',
  openGraph: {
    title: 'Upholstery & Furniture Cleaning Houston - Dirt Free',
    description: 'TRUCK POWERED furniture cleaning. Safe for all fabrics. Test spot guaranteed. 35+ years experience.',
    type: 'website',
  },
}

export default function UpholsteryCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Upholstery Cleaning",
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
            "description": "Professional upholstery and furniture cleaning services. Safe for all fabric types with test spot guarantee."
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
                  <Award className="w-4 h-4 text-amber-600" />
                  Since 1990
                </span>
                <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Fabric-Safe Certified
                </span>
                <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  Test Spot Guaranteed
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
                Professional Upholstery Cleaning in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-gray-700">
                Safe, Effective Cleaning for Sofas, Chairs & All Upholstered Furniture
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-gray-700">Safe for All Common Fabric Types</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-gray-700">Chemical-Free "Super Water" Technology</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-gray-700">Remove Stains, Odors & Allergens</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-gray-700">Extend Your Furniture's Lifespan</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Refresh Your Furniture
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg border-2 border-gray-200"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
              </div>

              <p className="mt-6 text-sm text-gray-600">
                Free Test Spot on Inconspicuous Area
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-gradient-to-br from-white to-amber-100 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white">
                <div className="text-center text-gray-600">
                  <Sofa className="w-32 h-32 mx-auto mb-4 text-amber-600" />
                  <p className="text-sm font-semibold">Hero Image: Beautiful clean furniture</p>
                  <p className="text-xs">(Before/after or family enjoying clean couch)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE FURNITURE DILEMMA SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Your Furniture Deserves the Same Care as Your Carpets
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Yet Most People Never Have It Professionally Cleaned
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-700 mb-6">
              Think about it: Your furniture gets just as much use as your carpets - maybe more. You sit on it daily. Your kids jump on it. Your pets nap on it. Food gets dropped. Drinks get spilled. Dust accumulates.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Yet while most people have their carpets professionally cleaned every few years, upholstery cleaning often gets overlooked.
            </p>
            <p className="text-xl font-semibold text-gray-900 mb-6">The result?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-6xl mx-auto">
            {/* Visible Problems */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sofa className="w-8 h-8 text-red-600" />
                Visible Problems
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Stains that won't come out with spot cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Dingy, faded appearance that makes furniture look old</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Pet stains and persistent odors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Dust and dirt embedded in fabric</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Allergy triggers lurking in cushions</span>
                </li>
              </ul>
            </div>

            {/* Hidden Problems */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-8 h-8 text-purple-600" />
                Hidden Problems
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Dust mites living in upholstery (thousands per piece)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Pet dander embedded deep in fabric</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Body oils and dead skin cells accumulated over time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Bacteria and germs from daily use</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Allergens that affect your family's health</span>
                </li>
              </ul>
            </div>
          </div>

          {/* The Investment Problem */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-2xl p-8 max-w-4xl mx-auto mb-8">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-10 h-10" />
              <h3 className="text-2xl font-bold">The Investment Problem</h3>
            </div>
            <p className="text-lg mb-4">
              You invested hundreds or thousands of dollars in your furniture. A quality sofa costs $1,000-$5,000+. Dining chairs, accent chairs, sectionals - it all adds up.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-4">
              <p className="text-xl font-bold mb-2">The Question:</p>
              <p className="text-lg">
                Would you rather spend $150-300 to have your furniture professionally cleaned and protected, or $3,000+ to replace it prematurely?
              </p>
            </div>
            <p className="text-lg font-semibold">
              Professional upholstery cleaning isn't an expense - it's furniture maintenance that extends the life of your investment.
            </p>
          </div>

          {/* The Good News */}
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">The Good News:</h3>
            <p className="text-lg text-gray-700 mb-6">
              Most upholstery can be safely and effectively cleaned to look like new again - removing stains, eliminating odors, and restoring appearance - all while protecting your furniture investment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get Your Furniture Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FABRIC TYPES & SAFETY SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            We're Fabric Experts - We Know What's Safe for Your Furniture
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            The #1 Concern: "Will This Damage My Furniture?"
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-700 mb-6">
              This is the most common question we hear, and it's a valid concern. Different fabrics require different cleaning approaches. Using the wrong method or chemicals can damage delicate fabrics, set stains permanently, or cause shrinkage.
            </p>
            <p className="text-xl font-bold text-gray-900 mb-6">
              That's why we're trained and certified in upholstery fabric care.
            </p>
          </div>

          {/* Fabric Types Grid - Due to length, I'll summarize key fabric categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Natural Fibers */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Natural Fibers</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Cotton:</strong> Most cleanable, durable, responds well to steam</li>
                <li><strong>Linen:</strong> Delicate, requires gentle approach</li>
                <li><strong>Wool:</strong> Needs temperature control to prevent shrinkage</li>
                <li><strong>Silk:</strong> Most delicate, expert handling only</li>
              </ul>
            </div>

            {/* Synthetic Fabrics */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Synthetic Fabrics</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Microfiber:</strong> Popular, attracts oils, special technique</li>
                <li><strong>Polyester:</strong> Durable, cleans well, fast drying</li>
                <li><strong>Nylon:</strong> Strong, resilient, excellent results</li>
                <li><strong>Olefin:</strong> Very colorfast, moisture-resistant</li>
              </ul>
            </div>

            {/* Special Fabrics */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-8 h-8 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-900">Special Fabrics</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Velvet:</strong> Requires low-moisture, can crush</li>
                <li><strong>Chenille:</strong> Textured, tricky, specific technique</li>
                <li><strong>Leather:</strong> Different process, conditioning needed</li>
                <li><strong>Blends:</strong> Assessed individually</li>
              </ul>
            </div>
          </div>

          {/* Upholstery Cleaning Codes */}
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto mb-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Upholstery Codes - What They Mean</h3>
            <p className="text-gray-700 mb-6 text-center">Your furniture may have a cleaning code tag (usually under cushions):</p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Droplet className="w-5 h-5 text-blue-600" />
                  W - Water-Based Cleaning
                </h4>
                <p className="text-sm text-gray-700">Can be cleaned with water-based solutions. Most upholstery falls in this category. Perfect for our steam cleaning process.</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-purple-600" />
                  S - Solvent-Based Only
                </h4>
                <p className="text-sm text-gray-700">Requires dry-cleaning solvents. No water-based cleaning. We refer these to specialized dry cleaners.</p>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  WS or S/W - Either Method
                </h4>
                <p className="text-sm text-gray-700">Can use water or solvent cleaning. We typically use water-based for best results. Most versatile fabric type.</p>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-600" />
                  X - Vacuum Only
                </h4>
                <p className="text-sm text-gray-700">Cannot be wet cleaned. Professional cleaning not recommended. Vacuum and brush only.</p>
              </div>
            </div>

            <p className="text-center mt-6 text-gray-700 font-semibold">
              No Code? We inspect and test to determine the safest cleaning method.
            </p>
          </div>

          {/* Safety Protocol */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Safety Protocol:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <strong>Fabric Identification</strong> - We identify your fabric type and check for cleaning codes
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <strong>Test Spot First</strong> - We test in an inconspicuous area before proceeding
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <strong>Manufacturer Methods</strong> - We follow manufacturer-recommended cleaning approaches
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <strong>Your Approval</strong> - You see test results before we proceed with full cleaning
                </div>
              </div>
            </div>
            <p className="text-center mt-6 text-xl font-bold">
              We've cleaned thousands of furniture pieces over 35+ years. We know fabrics.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THE DIRT FREE PROCESS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            How We Clean Your Upholstered Furniture
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Our Proven 7-Step Upholstery Cleaning Process
          </p>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Step 1 */}
            <div className="flex gap-6 items-start bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Pre-Inspection & Fabric Assessment</h3>
                <p className="text-gray-700 mb-3">
                  We examine your furniture thoroughly: identify fabric type, check for cleaning codes, locate stains and problem areas, look for existing damage, check for colorfastness issues, and assess overall condition.
                </p>
                <p className="text-sm font-semibold text-blue-900">
                  We're looking for: Can this fabric be safely cleaned? What cleaning method is appropriate? Are there any risk factors?
                </p>
              </div>
            </div>

            {/* Step 2 - TEST SPOT (Most Important!) */}
            <div className="flex gap-6 items-start bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  Test Spot Application
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </h3>
                <p className="text-lg font-semibold text-green-900 mb-3">This is your safety net.</p>
                <p className="text-gray-700 mb-3">
                  We perform a test spot on an inconspicuous area (usually bottom cushion edge or back of furniture). We apply our cleaning solution, check for color bleeding or fabric issues, demonstrate expected results, and get your approval before proceeding.
                </p>
                <p className="text-lg font-bold text-green-900">
                  If you don't like what you see, we stop. No charge.
                </p>
              </div>
            </div>

            {/* Steps 3-7 - Condensed for length */}
            <div className="flex gap-6 items-start bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Pre-Treatment</h3>
                <p className="text-gray-700">
                  We pre-treat stains, high-traffic zones (armrests, seat cushions), pet accident areas, food/drink spills, and heavily soiled areas with proprietary stain removers that are safe for fabric and family.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Deep Steam Cleaning</h3>
                <p className="text-gray-700 mb-3">
                  Using our TRUCK POWERED equipment with hot water extraction and chemical-free "Super Water" technology. Deep penetration into upholstery fibers with industrial-strength suction extracts dirt, embedded soil, body oils, pet dander, allergens, dust mites, stains, and years of accumulated contaminants.
                </p>
                <p className="text-sm font-semibold text-orange-900">
                  Temperature and pressure controlled for fabric safety
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-8">
              <div className="w-16 h-16 bg-cyan-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-2xl">
                5-7
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Finishing Steps</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Stain Treatment & Rinsing:</strong> Additional attention to stubborn stains, complete rinsing, no soap residue</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Grooming & Drying:</strong> Fabric grooming, speed drying techniques, optimal positioning (4-24 hours depending on fabric)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Inspection & Protection:</strong> Walk-through, optional Scotchgard application, care instructions provided</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Schedule Your Furniture Cleaning
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. COMMON PROBLEMS - Condensed */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Problems We Solve Every Day
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Heart className="w-6 h-6 text-red-600" />
                Pet Stains & Odors
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Specialized pet odor neutralization with deep extraction. Guaranteed odor elimination. Safe for pets immediately after cleaning.
              </p>
              <p className="text-xs text-green-600 font-semibold">Success Rate: Very High</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Droplet className="w-6 h-6 text-blue-600" />
                Food & Drink Stains
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Red wine, coffee, soda, juice, grease, sauces, chocolate. Stain-specific treatment with multiple cleaning passes if needed.
              </p>
              <p className="text-xs text-blue-600 font-semibold">Fresh stains are easier - call us soon!</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-6 h-6 text-purple-600" />
                Kids & General Grime
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Sticky fingers, crayon marks, mystery stains, juice boxes, snack crumbs. Comprehensive cleaning safe for kids.
              </p>
              <p className="text-xs text-purple-600 font-semibold">Furniture that looks clean again!</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-amber-600" />
                Dingy, Faded Appearance
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Body oils, dust, airborne soil accumulation. Deep cleaning removes accumulated oils and soil, restores original vibrancy.
              </p>
              <p className="text-xs text-amber-600 font-semibold">Dramatically cleaner and brighter!</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Wind className="w-6 h-6 text-cyan-600" />
                Allergens & Dust Mites
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                High-temperature steam kills dust mites. Complete extraction of allergens, pet dander, pollen. Improves indoor air quality.
              </p>
              <p className="text-xs text-cyan-600 font-semibold">Health Benefit: Reduced allergy symptoms</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
                Water Damage
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Roof leaks, floods, spills that soaked through, moisture/mildew. Water extraction, mildew treatment, sanitization.
              </p>
              <p className="text-xs text-orange-600 font-semibold">Quick response prevents permanent damage!</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-6">Which problem sounds familiar? We solve them every day for Houston homeowners.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:7137302782" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
              <Link href="/quote" className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                Describe Your Problem
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT WE CLEAN SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            All Types of Upholstered Furniture
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            From Your Living Room to Office - We Clean It All
          </p>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {/* Residential Furniture */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Home className="w-10 h-10 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">Residential Furniture</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Living Room:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Sofas and loveseats</li>
                    <li>• Sectionals (all sizes)</li>
                    <li>• Recliners</li>
                    <li>• Accent chairs</li>
                    <li>• Ottomans</li>
                    <li>• Sleeper sofas</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Dining Room:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Dining chairs (fabric seats & backs)</li>
                    <li>• Upholstered bench seating</li>
                    <li>• Bar stools</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Bedroom:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Upholstered headboards</li>
                    <li>• Bedroom chairs</li>
                    <li>• Vanity stools</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Home Office:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Desk chairs</li>
                    <li>• Office guest chairs</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Commercial Furniture */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Package className="w-10 h-10 text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-900">Commercial Furniture</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Office Environments:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Reception seating</li>
                    <li>• Conference room chairs</li>
                    <li>• Executive furniture</li>
                    <li>• Cubicle chairs</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Medical Facilities:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Waiting room chairs</li>
                    <li>• Patient seating</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Restaurants & Hospitality:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Dining booths</li>
                    <li>• Bar stools</li>
                    <li>• Lounge furniture</li>
                    <li>• Hotel lobby seating</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Specialty Items */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-10 h-10 text-amber-600" />
                <h3 className="text-2xl font-bold text-gray-900">Specialty Items</h3>
              </div>

              <div className="space-y-4">
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Car & boat interiors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>RV furniture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Church pew cushions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Antique furniture (with extra care)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Custom upholstery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Outdoor cushions (weather permitting)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* What We Don't Clean */}
          <div className="bg-gray-100 rounded-xl p-8 max-w-4xl mx-auto mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">What We Don't Clean:</h3>
            <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-red-600">✗</span>
                <span>Fabrics with "X" (vacuum only) codes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">✗</span>
                <span>Dry-clean-only fabrics (we can recommend specialists)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">✗</span>
                <span>Severely water-damaged items (mold/mildew)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">✗</span>
                <span>Furniture with structural damage</span>
              </li>
            </ul>
          </div>

          <div className="text-center mt-8">
            <p className="text-lg text-gray-700 mb-4">Don't see your furniture type listed? Ask us!</p>
            <a href="tel:7137302782" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-lg">
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 7. PRICING & PACKAGES SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Upholstery Cleaning Pricing
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Per-Piece Pricing - Fair, Transparent, No Hidden Fees
          </p>

          {/* Typical Pricing */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-6 px-8">
                <h3 className="text-2xl font-bold text-center">Typical Pricing Guide</h3>
                <p className="text-center text-sm mt-2">(Final price depends on size, fabric type, condition)</p>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-lg mb-4 text-gray-900">Seating Furniture:</h4>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Dining Chair (seat only)</span>
                        <span className="font-bold text-blue-600">$25-$40</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Dining Chair (seat & back)</span>
                        <span className="font-bold text-blue-600">$40-$60</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Accent Chair</span>
                        <span className="font-bold text-blue-600">$60-$90</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Recliner</span>
                        <span className="font-bold text-blue-600">$80-$120</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Ottoman</span>
                        <span className="font-bold text-blue-600">$40-$60</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-lg mb-4 text-gray-900">Sofas & Sectionals:</h4>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Loveseat (2-seater)</span>
                        <span className="font-bold text-blue-600">$100-$140</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Standard Sofa (3-seater)</span>
                        <span className="font-bold text-blue-600">$130-$180</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Large Sofa (4+ seats)</span>
                        <span className="font-bold text-blue-600">$160-$220</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Sectional (per section)</span>
                        <span className="font-bold text-blue-600">$80-$120</span>
                      </li>
                      <li className="flex justify-between items-center pb-2 border-b border-gray-200">
                        <span className="text-gray-700">Sleeper Sofa</span>
                        <span className="font-bold text-blue-600">$150-$200</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3">What's Included:</h4>
                  <div className="grid md:grid-cols-2 gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">Pre-inspection & fabric assessment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">Test spot in inconspicuous area</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">Pre-treatment of stains</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">TRUCK POWERED steam cleaning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">Complete soil & allergen extraction</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-700">Grooming & speed drying</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Packages */}
          <div className="max-w-6xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Popular Package Deals</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Living Room Package</h4>
                <div className="text-3xl font-bold text-blue-600 mb-4">$280-$380</div>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li>• Standard sofa (3-seater)</li>
                  <li>• 2 accent chairs</li>
                  <li>• Save $40-60 vs individual pricing</li>
                </ul>
                <Link href="/quote" className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
                  Get Quote
                </Link>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-6 shadow-md border-2 border-amber-300">
                <div className="inline-block bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">MOST POPULAR</div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Carpet + Furniture Combo</h4>
                <div className="text-3xl font-bold text-amber-600 mb-4">Save 15%</div>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li>• Get carpet cleaning done</li>
                  <li>• Add furniture for 15% off</li>
                  <li>• Most cost-effective option</li>
                </ul>
                <Link href="/quote" className="block text-center bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition-colors">
                  Get Combo Quote
                </Link>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Dining Set Package</h4>
                <div className="text-3xl font-bold text-blue-600 mb-4">$180-$280</div>
                <ul className="space-y-2 text-sm text-gray-700 mb-6">
                  <li>• 6-8 dining chairs</li>
                  <li>• Seat & back cleaning</li>
                  <li>• Per-chair discount applied</li>
                </ul>
                <Link href="/quote" className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
                  Get Quote
                </Link>
              </div>
            </div>
          </div>

          {/* Investment Comparison */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center">The Investment Comparison</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">$150-180</div>
                <div className="text-lg mb-3">Professional sofa cleaning</div>
                <div className="text-sm opacity-90">Extends furniture life 3-5+ years</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">$2,000+</div>
                <div className="text-lg mb-3">Replace your sofa</div>
                <div className="text-sm opacity-90">Because it wasn't maintained</div>
              </div>
            </div>
            <p className="text-center mt-6 text-lg font-semibold">
              Cleaning your furniture is an investment in its longevity, not an expense.
            </p>
          </div>
        </div>
      </section>

      {/* 8. FABRIC PROTECTION (SCOTCHGARD) SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Scotchgard™ Fabric Protection
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Keep Your Freshly Cleaned Furniture Looking New Longer
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12 max-w-6xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Add Fabric Protection?</h3>
              <p className="text-gray-700 mb-6">
                After investing in professional upholstery cleaning, Scotchgard protection creates an invisible barrier that helps prevent future stains and makes spills easier to clean.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Stain Resistance</h4>
                    <p className="text-sm text-gray-600">Repels liquids, giving you time to blot spills before they set</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Droplet className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Water & Oil Repellency</h4>
                    <p className="text-sm text-gray-600">Protects against both water-based and oil-based spills</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Easier Maintenance</h4>
                    <p className="text-sm text-gray-600">Daily spills wipe away easily, reducing permanent staining</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Extends Clean Appearance</h4>
                    <p className="text-sm text-gray-600">Furniture stays cleaner longer between professional cleanings</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">The Red Wine Test</h3>
              <div className="aspect-video bg-white rounded-lg flex items-center justify-center mb-4">
                <div className="text-center text-gray-600">
                  <Droplet className="w-24 h-24 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm">Image: Side-by-side comparison</p>
                  <p className="text-xs">Protected vs Unprotected fabric</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4">
                When red wine is spilled on unprotected fabric, it soaks in immediately. On Scotchgard-protected fabric, it beads up on the surface, giving you time to blot it away.
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-xs text-gray-600 mb-2"><strong>Who Should Get Protection?</strong></p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>✓ Families with young children</li>
                  <li>✓ Pet owners</li>
                  <li>✓ Light-colored furniture</li>
                  <li>✓ High-traffic living areas</li>
                  <li>✓ Anyone who wants maximum protection</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Protection Details */}
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <Clock className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">How Long Does It Last?</h4>
              <p className="text-sm text-gray-700">
                12-18 months with normal use. Reapplication recommended with next professional cleaning.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">Is It Safe?</h4>
              <p className="text-sm text-gray-700">
                Yes! Scotchgard is EPA-registered, non-toxic when dry, and safe for kids and pets.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <DollarSign className="w-12 h-12 text-amber-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-2">How Much Does It Cost?</h4>
              <p className="text-sm text-gray-700">
                Typically $30-60 per furniture piece. Best value when added during cleaning.
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-700 mb-4">Add Scotchgard protection when you get your quote</p>
            <Link href="/quote" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
              Get Quote with Protection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. BEFORE & AFTER SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Before & After Transformations
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Real Results from Houston Homes
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Before/After 1 - Pet Stains */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Pet Stains</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Pet Stain Removal - Sofa</h4>
                <p className="text-sm text-gray-700 mb-4">Multiple pet accidents on microfiber sofa. Complete odor and stain elimination.</p>
                <p className="text-xs text-blue-600 italic">"I thought I'd have to replace it. Now it looks brand new!" - Sarah K., Katy</p>
              </div>
            </div>

            {/* Before/After 2 - Dingy Sectional */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-blue-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Dingy Sectional</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Full Restoration - Sectional</h4>
                <p className="text-sm text-gray-700 mb-4">5 years of body oils, dust, and grime. Restored to original brightness.</p>
                <p className="text-xs text-blue-600 italic">"I can't believe this is the same couch!" - Mike T., Cypress</p>
              </div>
            </div>

            {/* Before/After 3 - Food Stains */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Food Stains</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Dining Chairs - Food & Grease</h4>
                <p className="text-sm text-gray-700 mb-4">Years of food stains and grease. Complete restoration of fabric appearance.</p>
                <p className="text-xs text-blue-600 italic">"Like having brand new chairs!" - Jennifer L., Sugar Land</p>
              </div>
            </div>

            {/* Before/After 4 - Water Damage */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Water Damage</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Water Damage Recovery - Loveseat</h4>
                <p className="text-sm text-gray-700 mb-4">Roof leak caused water staining. Extracted moisture and restored appearance.</p>
                <p className="text-xs text-blue-600 italic">"Saved us from buying new furniture!" - David M., Tomball</p>
              </div>
            </div>

            {/* Before/After 5 - Red Wine */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Red Wine Stain</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Red Wine Emergency - Accent Chair</h4>
                <p className="text-sm text-gray-700 mb-4">Full glass of red wine spilled on cream-colored chair. Complete removal.</p>
                <p className="text-xs text-blue-600 italic">"No trace of the wine spill. Amazing!" - Lisa R., Pearland</p>
              </div>
            </div>

            {/* Before/After 6 - Kids' Room */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-[4/3] bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <Camera className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Before/After: Kids' Room Chair</p>
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-bold text-gray-900 mb-2">Kids' Playroom - Recliner</h4>
                <p className="text-sm text-gray-700 mb-4">Juice, snacks, markers, mystery stains. Complete transformation back to clean.</p>
                <p className="text-xs text-blue-600 italic">"My kids' furniture looks new again!" - Amanda W., Spring</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-6">Ready to Transform Your Furniture?</p>
            <Link href="/quote" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
              Get Your Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Your Upholstery Cleaning Questions Answered
          </p>

          <div className="max-w-4xl mx-auto space-y-6">
            {/* FAQ 1 */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-600" />
                Will cleaning damage my furniture fabric?
              </h3>
              <p className="text-gray-700">
                No, when done correctly. We identify your fabric type, check cleaning codes, perform a test spot first, and get your approval before proceeding. Our technicians are trained in fabric care and use appropriate methods for each fabric type.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Clock className="w-6 h-6 text-green-600" />
                How long does it take for upholstery to dry?
              </h3>
              <p className="text-gray-700">
                Typically 4-12 hours depending on fabric type, thickness, and humidity. Microfiber and synthetic fabrics dry faster (4-6 hours). Natural fibers like cotton may take 8-12 hours. We use speed drying techniques to minimize drying time.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-purple-600" />
                Can you remove all stains?
              </h3>
              <p className="text-gray-700">
                We can remove or significantly improve most stains. Success depends on: type of stain, how long it's been there, fabric type, and previous cleaning attempts. We're honest - if we can't remove it during the test spot, we'll tell you. Pet stains, food, drinks: very high success rate. Permanent dyes, bleach damage: limited.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-amber-600" />
                How much does upholstery cleaning cost?
              </h3>
              <p className="text-gray-700">
                Pricing is per piece: Dining chairs: $25-60. Accent chairs: $60-90. Sofas: $130-220. Sectionals: $80-120 per section. Final price depends on size, fabric type, and condition. Bundle discounts available, especially when combined with carpet cleaning (save 15%).
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-600" />
                Is your cleaning process safe for kids and pets?
              </h3>
              <p className="text-gray-700">
                Yes! We use chemical-free "Super Water" technology - just ionized water with no harsh chemicals. It's safe for kids and pets immediately after cleaning. No toxic residues, no fumes, no chemical smell. Your family's safety is our priority.
              </p>
            </div>

            {/* FAQ 6 */}
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Heart className="w-6 h-6 text-rose-600" />
                How do I prepare my furniture for cleaning?
              </h3>
              <p className="text-gray-700">
                Minimal prep needed: Remove loose items (pillows, throws, decorative items). Vacuum if you'd like (we'll do pre-cleaning anyway). Clear access to furniture. Move small items if needed (or we can help). That's it! We handle the rest.
              </p>
            </div>

            {/* FAQ 7 */}
            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <RefreshCw className="w-6 h-6 text-cyan-600" />
                How often should I have my upholstery professionally cleaned?
              </h3>
              <p className="text-gray-700">
                Every 12-24 months for most households. More frequently if: You have pets (every 6-12 months), young children, light-colored furniture, allergies/asthma, high-traffic areas. Regular cleaning extends furniture life significantly.
              </p>
            </div>

            {/* FAQ 8 */}
            <div className="bg-gradient-to-r from-green-50 to-lime-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-green-600" />
                What's the difference between DIY and professional cleaning?
              </h3>
              <p className="text-gray-700">
                DIY machines lack power: rental machines have weak suction (can't extract deep soil). Professional = TRUCK POWERED equipment with industrial strength. DIY often leaves soap residue that attracts dirt. Professional = complete extraction, no residue. Professionals know fabric types and safe methods.
              </p>
            </div>

            {/* FAQ 9 */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-purple-600" />
                Can you clean leather furniture?
              </h3>
              <p className="text-gray-700">
                Yes! Leather requires a different process: specialized leather cleaners, gentle cleaning methods, conditioning to prevent cracking, and protection application. We handle all types: genuine leather, bonded leather, faux leather. Each requires specific care.
              </p>
            </div>

            {/* FAQ 10 */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Target className="w-6 h-6 text-amber-600" />
                Do you offer Scotchgard protection?
              </h3>
              <p className="text-gray-700">
                Yes! We highly recommend it. Scotchgard creates an invisible barrier: repels liquids (giving you time to blot spills), prevents stains from setting, makes future cleaning easier, and extends the clean appearance. Cost: typically $30-60 per furniture piece. Lasts 12-18 months.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-4">Have more questions? Call us!</p>
            <a href="tel:7137302782" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-xl">
              <Phone className="w-6 h-6" />
              (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 11. TRUST & TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Trusted by Houston Families Since 1990
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            35+ Years of Furniture Cleaning Expertise
          </p>

          {/* Trust Badges */}
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <Award className="w-16 h-16 text-amber-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">35+</div>
              <div className="text-sm text-gray-600">Years in Business</div>
            </div>

            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <Users className="w-16 h-16 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">50,000+</div>
              <div className="text-sm text-gray-600">Satisfied Customers</div>
            </div>

            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <Star className="w-16 h-16 text-amber-500 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>

            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <Shield className="w-16 h-16 text-green-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">100%</div>
              <div className="text-sm text-gray-600">Satisfaction Guarantee</div>
            </div>
          </div>

          {/* Customer Testimonials */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Our microfiber sectional looked hopeless after years of use and pet stains. Dirt Free made it look brand new! The test spot gave me confidence they knew what they were doing."
              </p>
              <p className="font-bold text-gray-900">- Rachel M.</p>
              <p className="text-sm text-gray-600">Katy, TX (Sectional Sofa)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I had my dining room chairs cleaned after hosting Thanksgiving. Wine and gravy stains completely gone! The fabric looks fresh and the chairs smell clean. Highly recommend!"
              </p>
              <p className="font-bold text-gray-900">- Tom B.</p>
              <p className="text-sm text-gray-600">Cypress, TX (8 Dining Chairs)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Professional, knowledgeable, and respectful of my antique furniture. They tested first, explained everything, and the results were fantastic. My vintage chair looks beautiful again!"
              </p>
              <p className="font-bold text-gray-900">- Patricia L.</p>
              <p className="text-sm text-gray-600">Sugar Land, TX (Antique Accent Chair)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We bundle our carpet and furniture cleaning every year. Best decision! Our whole house feels refreshed. The 15% combo discount makes it very affordable. Great value!"
              </p>
              <p className="font-bold text-gray-900">- Kevin & Maria S.</p>
              <p className="text-sm text-gray-600">Pearland, TX (Sofa + Carpets)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Two kids under 5 means constant spills. Dirt Free has saved our light gray sofa multiple times! The Scotchgard protection is a lifesaver - spills just wipe away now."
              </p>
              <p className="font-bold text-gray-900">- Jessica T.</p>
              <p className="text-sm text-gray-600">Tomball, TX (Living Room Set)</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I was skeptical about getting my velvet chair cleaned - so delicate! They knew exactly how to handle it. Low moisture method, gentle cleaning, perfect results. Experts for sure!"
              </p>
              <p className="font-bold text-gray-900">- Diana R.</p>
              <p className="text-sm text-gray-600">Spring, TX (Velvet Accent Chair)</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/reviews" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-lg">
              Read More Reviews
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. SERVICE AREAS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Serving the Greater Houston Area
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional Upholstery Cleaning Throughout Houston & Surrounding Communities
          </p>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center gap-3 mb-6">
                <MapPin className="w-8 h-8 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">Our Service Area</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="font-bold text-gray-900 mb-2">Primary Cities:</div>
                  <ul className="text-gray-700 space-y-1">
                    <li>Houston</li>
                    <li>Katy</li>
                    <li>Sugar Land</li>
                    <li>Cypress</li>
                    <li>The Woodlands</li>
                    <li>Pearland</li>
                    <li>Spring</li>
                    <li>Tomball</li>
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-gray-900 mb-2">Also Serving:</div>
                  <ul className="text-gray-700 space-y-1">
                    <li>Richmond</li>
                    <li>Rosenberg</li>
                    <li>Missouri City</li>
                    <li>Stafford</li>
                    <li>Bellaire</li>
                    <li>West University</li>
                    <li>Memorial</li>
                    <li>River Oaks</li>
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-gray-900 mb-2">Neighborhoods:</div>
                  <ul className="text-gray-700 space-y-1">
                    <li>Heights</li>
                    <li>Montrose</li>
                    <li>Galleria</li>
                    <li>Energy Corridor</li>
                    <li>Clear Lake</li>
                    <li>Kingwood</li>
                    <li>Humble</li>
                    <li>Cinco Ranch</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center bg-gray-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 mb-4">
                Don't see your area listed? We likely serve it! Give us a call to confirm.
              </p>
              <a href="tel:7137302782" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-xl">
                <Phone className="w-6 h-6" />
                (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 13. RELATED SERVICES SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Complete Home Cleaning Solutions
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Bundle & Save - Get Your Entire Home Refreshed
          </p>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Link href="/services/carpet-cleaning" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                  <Home className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Carpet Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Deep steam cleaning for all carpet types. Most popular bundle with upholstery!
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/services/tile-grout" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-cyan-100 group-hover:bg-cyan-600 rounded-lg flex items-center justify-center transition-colors">
                  <Droplet className="w-6 h-6 text-cyan-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Tile & Grout Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Restore your tile floors and grout lines to like-new condition.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/services/area-rug" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 group-hover:bg-purple-600 rounded-lg flex items-center justify-center transition-colors">
                  <Package className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Area Rug Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Specialized cleaning for Persian, Oriental, and all area rugs.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/services/pet-stain-removal" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 group-hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                  <Heart className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Pet Stain & Odor Removal</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Specialized treatment for pet accidents on furniture and carpets.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/services/water-damage" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-100 group-hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors">
                  <AlertTriangle className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Water Damage Restoration</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Emergency water extraction and restoration for furniture and floors.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <Link href="/services/air-duct" className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-100 group-hover:bg-teal-600 rounded-lg flex items-center justify-center transition-colors">
                  <Wind className="w-6 h-6 text-teal-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Air Duct Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Improve indoor air quality with professional air duct cleaning.
              </p>
              <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 font-semibold">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Bundle Offer */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">Bundle & Save 15%!</h3>
            <p className="text-xl mb-6">
              Get upholstery cleaning with any other service and save 15% on the upholstery portion.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
              <p className="text-lg mb-2"><strong>Most Popular Combo:</strong></p>
              <p className="text-xl">Carpet Cleaning + Upholstery Cleaning</p>
              <p className="text-sm mt-2 opacity-90">Complete home refresh in one visit!</p>
            </div>
            <Link href="/quote" className="inline-flex items-center gap-2 bg-white text-amber-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
              Get Bundle Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 14. CARE & MAINTENANCE TIPS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Furniture Care Between Cleanings
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Simple Tips to Keep Your Upholstery Looking Great
          </p>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
            {/* Regular Maintenance */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <RefreshCw className="w-7 h-7 text-blue-600" />
                Regular Maintenance
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Vacuum Weekly:</strong> Use upholstery attachment to remove surface dust and prevent grinding into fabric
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Rotate Cushions:</strong> Flip and rotate seat cushions monthly for even wear
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Fluff Pillows:</strong> Plump and fluff cushions daily to maintain shape
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Protect from Sun:</strong> Use window treatments to prevent fabric fading from direct sunlight
                  </div>
                </li>
              </ul>
            </div>

            {/* Stain Prevention */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-7 h-7 text-amber-600" />
                Stain Prevention
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Use Throws & Covers:</strong> Protect high-traffic areas with washable throws
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>No Food on Furniture:</strong> Establish eating areas away from upholstered furniture when possible
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Pet Blankets:</strong> If pets are allowed on furniture, use dedicated washable blankets
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Scotchgard Protection:</strong> Reapply every 12-18 months for maximum stain resistance
                  </div>
                </li>
              </ul>
            </div>

            {/* Emergency Spill Response */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Zap className="w-7 h-7 text-red-600" />
                Emergency Spill Response
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold flex-shrink-0 mt-1">1.</span>
                  <div>
                    <strong>Act Fast:</strong> Blot (don't rub!) immediately with clean white cloth
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold flex-shrink-0 mt-1">2.</span>
                  <div>
                    <strong>Blot from Outside In:</strong> Prevent spreading the stain outward
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold flex-shrink-0 mt-1">3.</span>
                  <div>
                    <strong>Use Cold Water Only:</strong> Hot water can set protein-based stains
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold flex-shrink-0 mt-1">4.</span>
                  <div>
                    <strong>Call Professionals:</strong> For stubborn stains, don't use harsh chemicals - call us!
                  </div>
                </li>
              </ul>
            </div>

            {/* When to Call Professionals */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Phone className="w-7 h-7 text-green-600" />
                When to Call Professionals
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Set Stains:</strong> Old or dried stains need professional treatment
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Pet Accidents:</strong> Urine requires deep extraction and odor treatment
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Dingy Appearance:</strong> When furniture looks dull despite vacuuming
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Allergies Flaring:</strong> Deep cleaning removes allergens DIY can't reach
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Need Professional Cleaning?</h3>
            <p className="text-lg mb-6">
              Even with the best care, professional deep cleaning every 12-24 months keeps your furniture fresh, clean, and extends its lifespan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                Schedule Cleaning
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="tel:7137302782" className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors">
                <Phone className="w-5 h-5" />
                (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 15. WHY CHOOSE US SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Why Choose Dirt Free for Upholstery Cleaning?
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Fabric Expertise + Safety Guarantee + Proven Results
          </p>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fabric Expertise</h3>
              <p className="text-gray-700">
                We're trained and certified in upholstery fabric care. We know the difference between cotton, microfiber, velvet, and silk - and how to safely clean each one. 35+ years of experience with thousands of furniture pieces.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Test Spot Guarantee</h3>
              <p className="text-gray-700">
                We ALWAYS test first on an inconspicuous area. You see the results before we proceed. If you don't like what you see, we stop - no charge. This is your safety net and our commitment to your satisfaction.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">TRUCK POWERED Equipment</h3>
              <p className="text-gray-700">
                Not portable machines - true truck-mounted equipment with industrial suction power. Removes deep-embedded dirt, allergens, and contaminants that DIY machines can't touch. Better extraction = faster drying.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                <Droplet className="w-8 h-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Chemical-Free Safety</h3>
              <p className="text-gray-700">
                Our "Super Water" technology uses ionized water - no harsh chemicals needed. Safe for kids, pets, and people with allergies or sensitivities. Your family's health is our priority.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Honest Communication</h3>
              <p className="text-gray-700">
                We tell you the truth about what we can and can't do. If a stain is permanent or fabric is too delicate, we'll tell you upfront. No surprises, no false promises. Integrity matters.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Service</h3>
              <p className="text-gray-700">
                From pre-inspection to final walk-through, we handle everything. Optional Scotchgard protection, care instructions provided, and we're available if you have questions afterward. True full-service care.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Promise to You</h3>
              <p className="text-lg text-gray-700 mb-6">
                We'll treat your furniture with the same care and expertise we've provided to over 50,000 Houston-area customers since 1990. Your furniture investment deserves professional care - and we're here to provide it.
              </p>
              <div className="flex gap-1 justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600">4.9/5 Stars from 2,000+ Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. FINAL CTA SECTION */}
      <section className="py-16 md:py-28 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Protect Your Furniture Investment
            </h2>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Professional cleaning extends your furniture's life by years. Don't wait until it's too late - refresh your upholstery today.
            </p>

            {/* Investment Reminder */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold mb-2">$150-180</div>
                  <div className="text-sm opacity-90">Professional sofa cleaning</div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-3xl font-bold">vs.</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">$2,000+</div>
                  <div className="text-sm opacity-90">Replacing your sofa</div>
                </div>
              </div>
              <p className="mt-6 text-lg font-semibold">
                Cleaning is an investment. Replacement is an expense.
              </p>
            </div>

            {/* Three Ways to Get Started */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold mb-6">Three Ways to Get Started:</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Phone className="w-12 h-12 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">Call Us</h4>
                  <a href="tel:7137302782" className="text-xl font-bold hover:underline">
                    (713) 730-2782
                  </a>
                  <p className="text-sm mt-2 opacity-90">Speak to a furniture cleaning expert</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <FileText className="w-12 h-12 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">Get Free Quote</h4>
                  <Link href="/quote" className="inline-flex items-center gap-2 text-lg font-bold hover:underline mt-2">
                    Online Quote Form
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <p className="text-sm mt-2 opacity-90">Quick & easy online quote</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Mail className="w-12 h-12 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">Email Us</h4>
                  <a href="mailto:dirtfreecarpet@ymail.com" className="text-sm font-bold hover:underline break-all">
                    dirtfreecarpet@ymail.com
                  </a>
                  <p className="text-sm mt-2 opacity-90">Send photos & get estimate</p>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-gray-100 font-bold px-10 py-5 rounded-lg text-xl transition-colors shadow-xl"
              >
                Get Your Free Quote
                <ArrowRight className="w-6 h-6" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-10 py-5 rounded-lg text-xl transition-colors shadow-xl"
              >
                <Phone className="w-6 h-6" />
                Call (713) 730-2782
              </a>
            </div>

            {/* Current Offers */}
            <div className="bg-amber-500 text-gray-900 rounded-xl p-6 mb-8 max-w-2xl mx-auto">
              <h4 className="text-xl font-bold mb-2">Current Special Offers:</h4>
              <ul className="text-left space-y-2">
                <li className="flex items-start gap-2">
                  <Star className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>15% OFF</strong> upholstery when bundled with carpet cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>FREE</strong> Scotchgard on 4+ furniture pieces</span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>10% OFF</strong> for first-time customers</span>
                </li>
              </ul>
            </div>

            {/* Final Promises */}
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>Test Spot Guaranteed</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>Same-Day Service Available</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>

            <p className="mt-8 text-lg opacity-90">
              Serving Houston, Katy, Cypress, Sugar Land, The Woodlands & Surrounding Areas Since 1990
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
