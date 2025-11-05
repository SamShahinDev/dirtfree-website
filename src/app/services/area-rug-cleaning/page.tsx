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
  Sparkles,
  Package,
  Droplet,
  Wind,
  Clock,
  DollarSign,
  AlertTriangle,
  Camera,
  Heart,
  TrendingUp,
  Users,
  MapPin,
  Truck,
  Home,
  Building2,
  Zap,
  Target,
  RefreshCw,
  ThermometerSun,
  Flame
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Area Rug & Oriental Rug Cleaning Houston | Persian, Turkish | Dirt Free',
  description: 'Expert area rug cleaning in Houston. Persian, Oriental, Turkish, silk rugs. Off-site plant cleaning with free pick-up & delivery. Hand-wash available. 35+ years expertise. Call (713) 730-2782',
  keywords: 'area rug cleaning Houston, Persian rug cleaning, Oriental rug cleaning, silk rug cleaning, Turkish rug cleaning, antique rug cleaning, rug cleaning near me Houston, Katy rug cleaning',
  openGraph: {
    title: 'Expert Area Rug & Oriental Rug Cleaning - Houston - Dirt Free',
    description: 'Specialized care for fine rugs. Off-site plant cleaning. Free pick-up & delivery. 35+ years expertise.',
    type: 'website',
  },
}

export default function AreaRugCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Area Rug and Oriental Rug Cleaning",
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
              "areaServed": ["Houston", "Katy", "Cypress", "Sugar Land", "The Woodlands", "Pearland", "Spring", "Tomball"],
              "foundingDate": "1990",
              "priceRange": "$$"
            },
            "description": "Expert area rug cleaning for Persian, Oriental, Turkish, silk, and antique rugs. Off-site plant cleaning with free pick-up and delivery.",
            "offers": [
              {
                "@type": "Offer",
                "name": "Off-Site Plant Rug Cleaning",
                "description": "Comprehensive facility cleaning with immersion wash, dusting, and controlled drying"
              },
              {
                "@type": "Offer",
                "name": "In-Home Rug Cleaning",
                "description": "Convenient on-site cleaning for durable area rugs"
              }
            ]
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6 border border-amber-200">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-bold text-gray-900">Rug Specialists Since 1990</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
                Expert Area Rug & Oriental Rug Cleaning in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-6 text-gray-700 font-semibold">
                Specialized Care for Persian, Oriental, Turkish, and Fine Area Rugs
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Both In-Home & Off-Site Plant Cleaning Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Expertise with Wool, Silk & Delicate Fibers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Safe for Antique & Investment Pieces</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Free Pick-Up & Delivery Service</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold border border-gray-200">
                  <Award className="w-4 h-4 text-amber-600" />
                  35+ Years Experience
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold border border-gray-200">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Rug Specialists
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold border border-gray-200">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  Hand-Wash Available
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  Get Expert Rug Care
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <p className="mt-4 text-gray-600 font-semibold">
                Free Consultation • Serving Houston Since 1990
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-red-100 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white">
                <div className="text-center text-gray-600 p-8">
                  <Package className="w-32 h-32 mx-auto mb-4 text-amber-600" />
                  <p className="text-sm font-semibold">Hero Image: Beautiful Persian/Oriental rug</p>
                  <p className="text-xs">(Elegant room setting or cleaning facility)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY RUGS ARE DIFFERENT SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full mb-4 border border-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-bold text-gray-900">Important Information</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Your Fine Rugs Deserve Specialized Care
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Area Rugs Are NOT Wall-to-Wall Carpet
            </p>
          </div>

          {/* Comparison Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Construction & Materials */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-100">
              <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Construction & Materials</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-700"><strong>Fine Rugs:</strong> Hand-knotted or hand-woven with wool, silk, or natural fibers. Unique patterns, intricate designs.</p>
                <p className="text-sm text-gray-700"><strong>Carpet:</strong> Machine-made synthetic fibers, uniform construction.</p>
              </div>
            </div>

            {/* Dyes & Colors */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-100">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Dyes & Colors</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-700"><strong>Fine Rugs:</strong> Often natural vegetable dyes that can bleed if not tested. Vibrant, rich colors that develop patina.</p>
                <p className="text-sm text-gray-700"><strong>Carpet:</strong> Synthetic dyes, colorfast, fade-resistant.</p>
              </div>
            </div>

            {/* Value & Replaceability */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border-2 border-red-100">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Value & Replaceability</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-700"><strong>Fine Rugs:</strong> Investment pieces worth $500-$50,000+. Irreplaceable antiques, family heirlooms. Appreciate over time.</p>
                <p className="text-sm text-gray-700"><strong>Carpet:</strong> Depreciating asset, easily replaced.</p>
              </div>
            </div>
          </div>

          {/* Why This Matters */}
          <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-3">
              <Shield className="w-7 h-7 text-blue-600" />
              Why This Matters
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-lg mb-3 text-red-700 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Risks of Improper Cleaning
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Color bleeding and dye transfer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Fiber damage (especially silk, wool, viscose)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Shrinkage or distortion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Backing separation or delamination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Mold growth from improper drying</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Loss of texture and pile height</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">•</span>
                    <span>Permanent odors from chemical residue</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-3 text-green-700 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Benefits of Specialized Care
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Dye testing prevents bleeding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Fiber-appropriate cleaning methods</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>pH-balanced solutions for natural fibers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Controlled drying environment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Protects investment value</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Extends rug lifespan by decades</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">•</span>
                    <span>Preserves beauty and heirloom status</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Line */}
            <div className="mt-6 p-6 bg-amber-50 rounded-lg border-2 border-amber-200">
              <p className="text-lg font-bold text-gray-900 mb-2">
                The Bottom Line:
              </p>
              <p className="text-gray-700 leading-relaxed">
                Your fine rugs are art pieces, not floor covering. They require specialists who understand fiber types, dye stability, construction methods, and cultural origins. A carpet cleaning company that "also does rugs" doesn't have the expertise or equipment to properly care for your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TYPES OF RUGS WE CLEAN */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Types of Rugs We Clean
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We specialize in cleaning all types of fine and area rugs, from priceless antiques to contemporary designs
            </p>
          </div>

          {/* Rugs Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Persian Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Persian Rugs</h3>
                  <p className="text-sm text-amber-700 font-semibold">Iran Origins</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Kashan, Tabriz, Isfahan, Heriz, Qom, Kerman, and more. Hand-knotted masterpieces with intricate designs and natural dyes.
              </p>
              <p className="text-sm text-gray-600 italic">
                We understand the cultural significance and delicate nature of these investment pieces.
              </p>
            </div>

            {/* Oriental Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Oriental Rugs</h3>
                  <p className="text-sm text-red-700 font-semibold">Multiple Origins</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                From Turkey, Pakistan, India, Afghanistan, China, and Caucasus regions. Each origin has unique characteristics.
              </p>
              <p className="text-sm text-gray-600 italic">
                We adapt our cleaning methods to the specific origin and construction.
              </p>
            </div>

            {/* Turkish Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Turkish Rugs</h3>
                  <p className="text-sm text-orange-700 font-semibold">Oushak, Hereke, Kilim</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Known for soft colors, geometric patterns, and flat-weave kilims. Require specialized care for wool and cotton.
              </p>
              <p className="text-sm text-gray-600 italic">
                Gentle cleaning preserves the characteristic soft patina.
              </p>
            </div>

            {/* Tribal & Nomadic Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Tribal & Nomadic</h3>
                  <p className="text-sm text-purple-700 font-semibold">Traditional Weaving</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Authentic tribal rugs from Baluch, Kurdish, Turkmen, and other nomadic cultures. Bold colors, asymmetrical designs.
              </p>
              <p className="text-sm text-gray-600 italic">
                We honor the tradition and authenticity of these unique pieces.
              </p>
            </div>

            {/* Antique & Vintage Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Antique & Vintage</h3>
                  <p className="text-sm text-blue-700 font-semibold">50-200+ Years Old</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Museum-quality antiques and semi-antique rugs. Extremely delicate, often with fragile fibers and natural dyes.
              </p>
              <p className="text-sm text-gray-600 italic">
                Hand-washing and ultra-gentle techniques preserve these treasures.
              </p>
            </div>

            {/* Silk Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Silk Rugs</h3>
                  <p className="text-sm text-pink-700 font-semibold">Most Delicate</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Pure silk or silk blend rugs. Lustrous sheen, extremely fine knot count, highest value per square foot.
              </p>
              <p className="text-sm text-gray-600 italic">
                Off-site cleaning essential. Hand-washing or specialized methods only.
              </p>
            </div>

            {/* Contemporary & Designer Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Contemporary & Designer</h3>
                  <p className="text-sm text-teal-700 font-semibold">Modern Designs</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Modern hand-knotted rugs from brands like Stark, Nourison, or custom designs. Bold colors, abstract patterns.
              </p>
              <p className="text-sm text-gray-600 italic">
                We protect your investment in contemporary fine rugs.
              </p>
            </div>

            {/* Natural Fiber Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wind className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Natural Fiber Rugs</h3>
                  <p className="text-sm text-green-700 font-semibold">Jute, Sisal, Seagrass</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Natural plant-fiber rugs for coastal or organic aesthetics. Require specialized low-moisture cleaning.
              </p>
              <p className="text-sm text-gray-600 italic">
                We use techniques that prevent fiber damage and over-wetting.
              </p>
            </div>

            {/* Machine-Made Area Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Machine-Made Area Rugs</h3>
                  <p className="text-sm text-gray-700 font-semibold">Durable Construction</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Power-loomed or machine-made rugs. More durable, can handle in-home or off-site cleaning.
              </p>
              <p className="text-sm text-gray-600 italic">
                Affordable cleaning without sacrificing quality results.
              </p>
            </div>

            {/* Specialty Rugs */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Specialty Rugs</h3>
                  <p className="text-sm text-indigo-700 font-semibold">Unique Materials</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                Cowhide, shag, braided, hooked rugs, and tapestries. Each requires unique cleaning approaches.
              </p>
              <p className="text-sm text-gray-600 italic">
                Call us to discuss the best cleaning method for your specialty piece.
              </p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">
              Not sure what type of rug you have? We'll identify it and recommend the best care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call for Free Consultation
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Camera className="w-5 h-5" />
                Send Photos for Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. IN-HOME VS OFF-SITE CLEANING */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              In-Home vs. Off-Site Plant Cleaning
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We offer both options, but for fine and valuable rugs, off-site cleaning delivers superior results
            </p>
          </div>

          {/* Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* In-Home Cleaning */}
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">In-Home Cleaning</h3>
                  <p className="text-sm text-blue-700 font-semibold">Convenient & Fast</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">Best For:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Machine-made or synthetic area rugs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Durable wool rugs in good condition</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Larger rugs that are difficult to transport</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Light maintenance cleaning</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-2">Process:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Pre-inspection and dye testing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Dry soil removal and pre-treatment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Low-moisture or hot water extraction cleaning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span>Speed drying and grooming</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-green-700 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Advantages:
                  </p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Convenient - no need to move rug</li>
                    <li>• Faster turnaround (same day dry)</li>
                    <li>• Lower cost option</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-red-700 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Limitations:
                  </p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Cannot fully immerse rug for deep cleaning</li>
                    <li>• Limited ability to remove embedded soil</li>
                    <li>• Drying environment not controlled</li>
                    <li>• Less effective for heavily soiled or pet-affected rugs</li>
                  </ul>
                </div>
              </div>

              <p className="text-sm text-gray-600 italic">
                In-home cleaning works well for routine maintenance, but has limitations for deep cleaning or delicate rugs.
              </p>
            </div>

            {/* Off-Site Plant Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 relative overflow-hidden">
              {/* Recommended Badge */}
              <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Star className="w-3 h-3" />
                RECOMMENDED
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Off-Site Plant Cleaning</h3>
                  <p className="text-sm text-amber-700 font-semibold">Superior Results</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">Best For:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Persian, Oriental, Turkish, and fine hand-knotted rugs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Silk or delicate fiber rugs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Antique or investment pieces</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Heavily soiled or pet-affected rugs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Any rug you want the deepest, safest clean</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-2">Process:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Free pick-up from your home</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Comprehensive dusting removes pounds of soil</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Full immersion washing for deep cleaning</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Controlled drying in climate-controlled facility</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Free delivery back to your home</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-green-700 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Advantages:
                  </p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Deepest clean possible - immersion removes ALL soil</li>
                    <li>• Controlled environment prevents damage</li>
                    <li>• Hand-washing available for delicate pieces</li>
                    <li>• Proper dye testing and fiber-specific methods</li>
                    <li>• Inspection before and after cleaning</li>
                    <li>• Free pick-up and delivery (no effort for you)</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-amber-700 mb-2">Considerations:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Takes 7-14 days (depends on drying time)</li>
                    <li>• Higher cost due to specialized process</li>
                  </ul>
                </div>
              </div>

              <p className="text-sm text-gray-600 italic font-semibold">
                Off-site cleaning is the gold standard for fine rugs. If your rug is valuable, delicate, or heavily soiled, this is the best choice.
              </p>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto mb-12">
            <table className="w-full border-collapse bg-white rounded-xl overflow-hidden shadow-lg">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="px-6 py-4 text-left font-bold">Feature</th>
                  <th className="px-6 py-4 text-center font-bold">In-Home</th>
                  <th className="px-6 py-4 text-center font-bold bg-amber-700">Off-Site Plant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Soil Removal</td>
                  <td className="px-6 py-4 text-center text-gray-700">Good</td>
                  <td className="px-6 py-4 text-center bg-amber-50 font-bold text-green-700">Excellent</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Safe for Delicate Fibers</td>
                  <td className="px-6 py-4 text-center text-gray-700">Limited</td>
                  <td className="px-6 py-4 text-center bg-amber-50 font-bold text-green-700">Yes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Controlled Drying</td>
                  <td className="px-6 py-4 text-center text-gray-700">No</td>
                  <td className="px-6 py-4 text-center bg-amber-50 font-bold text-green-700">Yes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Hand-Wash Available</td>
                  <td className="px-6 py-4 text-center text-gray-700">No</td>
                  <td className="px-6 py-4 text-center bg-amber-50 font-bold text-green-700">Yes</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Deep Dusting</td>
                  <td className="px-6 py-4 text-center text-gray-700">Surface Only</td>
                  <td className="px-6 py-4 text-center bg-amber-50 font-bold text-green-700">Comprehensive</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Convenience</td>
                  <td className="px-6 py-4 text-center text-green-700 font-bold">High</td>
                  <td className="px-6 py-4 text-center bg-amber-50 text-gray-700">Pick-up/Delivery</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Turnaround Time</td>
                  <td className="px-6 py-4 text-center text-green-700 font-bold">Same Day</td>
                  <td className="px-6 py-4 text-center bg-amber-50 text-gray-700">7-14 Days</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-900">Cost</td>
                  <td className="px-6 py-4 text-center text-green-700 font-bold">Lower</td>
                  <td className="px-6 py-4 text-center bg-amber-50 text-gray-700">Higher</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Recommendation */}
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-8 border-2 border-green-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Target className="w-7 h-7 text-green-600" />
              Our Recommendation
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-gray-700">
              <div>
                <p className="font-bold text-green-700 mb-2">Choose In-Home Cleaning If:</p>
                <ul className="space-y-1 text-sm">
                  <li>• Your rug is machine-made or synthetic</li>
                  <li>• You need light maintenance cleaning</li>
                  <li>• Budget is a primary concern</li>
                  <li>• You need same-day results</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-amber-700 mb-2">Choose Off-Site Cleaning If:</p>
                <ul className="space-y-1 text-sm">
                  <li>• Your rug is Persian, Oriental, or hand-knotted</li>
                  <li>• Your rug is silk, antique, or valuable ($1,000+)</li>
                  <li>• Your rug is heavily soiled or has pet damage</li>
                  <li>• You want the absolute best results</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-700 italic">
              Not sure which option is best? Call us for a free consultation, and we'll recommend the safest, most effective method for your specific rug.
            </p>
          </div>
        </div>
      </section>

      {/* 5. OFF-SITE CLEANING PROCESS (11 STEPS) */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full mb-4 border border-amber-200 shadow-md">
              <RefreshCw className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-bold text-gray-900">Our Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Our Off-Site Plant Cleaning Process
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              11 meticulous steps to ensure the deepest, safest clean for your investment rugs
            </p>
          </div>

          {/* Process Steps */}
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">1</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Truck className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Free Pick-Up from Your Home</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    We schedule a convenient time to pick up your rug. We carefully roll and transport it to our facility. No effort required on your part.
                  </p>
                  <div className="bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-700"><strong>Tip:</strong> Take a photo before pick-up so you can see the dramatic before/after difference!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">2</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Camera className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Intake & Comprehensive Inspection</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    We photograph your rug and perform a detailed inspection. We identify fiber type, construction method, origin, condition, stains, damage, and specific areas of concern.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Fiber identification (wool, silk, cotton, synthetic, blend)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Construction analysis (hand-knotted, hand-tufted, flat-weave)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Damage assessment (tears, fraying, moth damage, dry rot)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Stain mapping for targeted treatment</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">3</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Wind className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Comprehensive Dusting</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    Using specialized equipment, we vibrate and beat the rug to remove embedded dry soil, dust, sand, and allergens. This step often removes <strong>3-5 pounds of soil per rug</strong> that you can't see or vacuum.
                  </p>
                  <div className="bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-700"><strong>Why It Matters:</strong> Abrasive soil particles act like sandpaper between fibers, wearing them down. Removing this soil dramatically extends rug life.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">4</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Droplet className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Dye Testing</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    <strong>Critical step!</strong> We test each color in your rug for dye stability. Many antique and Persian rugs use natural vegetable dyes that can bleed if not properly managed.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Test each color separately with cleaning solution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Identify any unstable dyes (especially reds, purples, browns)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Adjust pH and cleaning method to prevent bleeding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Use dye stabilizers if needed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">5</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Pre-Treatment of Stains</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    We apply targeted treatments to specific stains and heavily soiled areas before the main wash.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Protein stains:</strong> Blood, urine, food (enzyme treatments)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Oil-based stains:</strong> Grease, makeup (solvent treatments)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Pet stains:</strong> Urine crystals, odor molecules (specialized neutralizers)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Oxidizable stains:</strong> Coffee, tea, wine (stain removers)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">6</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Cleaning (Method Based on Rug)</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    We choose the cleaning method based on your rug's fiber, construction, and condition:
                  </p>
                  <div className="space-y-3">
                    <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                      <p className="font-bold text-green-800 mb-1">Full Immersion Wash (Most Rugs)</p>
                      <p className="text-sm text-gray-700">Rug is fully immersed in pH-balanced cleaning solution. Gentle agitation and thorough rinsing. Best for wool, cotton, synthetic, and most durable rugs.</p>
                    </div>
                    <div className="bg-pink-50 px-4 py-3 rounded-lg border border-pink-200">
                      <p className="font-bold text-pink-800 mb-1">Hand-Washing (Delicate Rugs)</p>
                      <p className="text-sm text-gray-700">Gentle hand-washing with soft brushes for silk, antique, or extremely delicate rugs. Maximum care and control.</p>
                    </div>
                    <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                      <p className="font-bold text-blue-800 mb-1">Low-Moisture Cleaning (Special Cases)</p>
                      <p className="text-sm text-gray-700">For natural fiber rugs (jute, sisal) that cannot tolerate immersion.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 7 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">7</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Droplet className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Thorough Rinsing</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    Multiple rinses with fresh water to remove all cleaning solution, soil, and contaminants. This is critical to prevent residue buildup.
                  </p>
                  <div className="bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-700"><strong>Why Multiple Rinses?</strong> Cleaning solution residue attracts dirt and can cause rapid re-soiling. We rinse until water runs completely clear.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 8 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">8</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Water Extraction</h3>
                  </div>
                  <p className="text-gray-700">
                    We use specialized equipment to extract the maximum amount of water from your rug, reducing drying time and preventing issues like mold, mildew, or browning.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 9 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">9</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <ThermometerSun className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Controlled Drying in Climate-Controlled Facility</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    Your rug dries in our temperature and humidity-controlled facility. We monitor the drying process to ensure proper air circulation and prevent issues.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Hung or laid flat depending on rug type</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Air movers ensure even drying</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Temperature and humidity controlled to prevent shrinkage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Typically takes 5-10 days depending on rug thickness and fiber</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 10 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">10</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Grooming & Final Inspection</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    Once dry, we groom the pile to restore texture and appearance. We perform a final quality control inspection to ensure your rug looks stunning.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Vacuum to remove any loose fibers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Brush pile to restore proper direction and texture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Inspect for any remaining stains or issues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Apply fiber protection if requested</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 11 */}
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">11</div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Truck className="w-6 h-6 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Free Delivery Back to Your Home</h3>
                  </div>
                  <p className="text-gray-700 mb-3">
                    We carefully roll your clean rug and deliver it back to your home. We'll place it exactly where you want it.
                  </p>
                  <div className="bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                    <p className="text-sm font-bold text-green-800">Your rug will look amazing, feel fresh, and smell clean. The colors will be vibrant, and you'll be reminded why you bought this beautiful piece in the first place!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Ready to Experience the Gold Standard in Rug Care?</h3>
              <p className="text-lg mb-6 opacity-90">
                Schedule your free pick-up today and see why customers trust us with their most valuable rugs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-amber-700 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  Schedule Free Pick-Up
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FIBER TYPES & CARE */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Understanding Rug Fiber Types & Care
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Different fibers require different care. We're experts in cleaning all fiber types safely.
            </p>
          </div>

          {/* Fiber Types Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Wool */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Wool</h3>
                  <p className="text-sm text-amber-700 font-semibold">Most Common, Durable</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Natural protein fiber. Resilient, stain-resistant, durable. Most Persian and Oriental rugs are wool. Can last 50-100+ years with proper care.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• pH-balanced cleaning solutions (wool is sensitive to alkaline cleaners)</li>
                <li>• Gentle agitation to avoid felting or pilling</li>
                <li>• Controlled drying to prevent shrinkage</li>
                <li>• Safe for immersion washing</li>
              </ul>
            </div>

            {/* Silk */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6 border-2 border-pink-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Silk</h3>
                  <p className="text-sm text-pink-700 font-semibold">Most Delicate, Luxurious</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Natural protein fiber from silkworms. Lustrous sheen, finest knot count, most expensive. Extremely delicate. Value: $100-$1,000+ per square foot.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Hand-washing ONLY (no machine agitation)</li>
                <li>• Cool water and pH-neutral solutions</li>
                <li>• Absolutely no bleach or harsh chemicals</li>
                <li>• Flat drying only (cannot hang - will stretch)</li>
                <li>• <strong>Off-site cleaning essential</strong></li>
              </ul>
            </div>

            {/* Cotton */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Wind className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Cotton</h3>
                  <p className="text-sm text-blue-700 font-semibold">Durable, Absorbent</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Natural cellulose fiber. Often used in rug foundations (warp/weft). Some contemporary rugs are 100% cotton. Durable and colorfast.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Tolerates water well, safe for immersion</li>
                <li>• Can handle warmer water than wool</li>
                <li>• Ensure complete drying to prevent mildew</li>
                <li>• May shrink if over-agitated while wet</li>
              </ul>
            </div>

            {/* Viscose/Rayon */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Viscose / Rayon</h3>
                  <p className="text-sm text-purple-700 font-semibold">Silk-Like, Delicate</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Man-made cellulose fiber (from wood pulp). Looks like silk but less expensive. Also called "art silk" or "banana silk." VERY delicate when wet.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• <strong>CRITICAL:</strong> Extremely weak when wet, fibers can dissolve</li>
                <li>• Low-moisture cleaning or careful immersion with quick drying</li>
                <li>• No scrubbing or agitation</li>
                <li>• Prone to permanent water marks</li>
                <li>• <strong>Requires expert handling</strong></li>
              </ul>
            </div>

            {/* Jute, Sisal, Seagrass */}
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <Wind className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Jute, Sisal, Seagrass</h3>
                  <p className="text-sm text-green-700 font-semibold">Natural Plant Fibers</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Natural plant-based fibers. Popular for coastal, natural, or organic aesthetics. Durable but sensitive to moisture.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• <strong>Cannot tolerate immersion</strong> - will rot or mildew</li>
                <li>• Low-moisture cleaning only</li>
                <li>• Fast drying essential</li>
                <li>• Vacuum regularly to prevent embedded soil</li>
              </ul>
            </div>

            {/* Synthetic Fibers */}
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Synthetic Fibers</h3>
                  <p className="text-sm text-gray-700 font-semibold">Polypropylene, Nylon, Polyester</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">
                <strong>About:</strong> Man-made petroleum-based fibers. Durable, stain-resistant, affordable. Common in machine-made rugs. Don't appreciate in value like natural fibers.
              </p>
              <p className="text-sm text-gray-600 mb-2"><strong>Care Requirements:</strong></p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Very durable, safe for immersion</li>
                <li>• Tolerates warmer water and stronger solutions</li>
                <li>• Dry quickly</li>
                <li>• In-home or off-site cleaning both work well</li>
              </ul>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-12 bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
            <p className="text-gray-900 font-bold mb-2 text-lg">Not Sure What Fiber Your Rug Is?</p>
            <p className="text-gray-700">
              That's okay! Most rug owners don't know. We'll identify your rug's fiber type during our inspection and use the appropriate cleaning method. That's what makes us specialists.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Pricing for Area Rug Cleaning
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Transparent pricing based on square footage, fiber type, and cleaning method
            </p>
          </div>

          {/* Pricing Factors */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Affects the Price?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Size</h4>
                <p className="text-sm text-gray-700">Measured in square feet. Larger rugs cost more, but price per square foot decreases.</p>
              </div>
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 text-center">
                <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Fiber Type</h4>
                <p className="text-sm text-gray-700">Delicate fibers (silk, viscose) require more care and cost more than durable fibers (wool, synthetic).</p>
              </div>
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">Condition</h4>
                <p className="text-sm text-gray-700">Heavily soiled rugs, pet damage, or difficult stains require additional treatment.</p>
              </div>
            </div>
          </div>

          {/* Pricing Examples */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Typical Pricing Examples</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* In-Home Pricing */}
              <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-8 h-8 text-blue-600" />
                  <h4 className="text-xl font-bold text-gray-900">In-Home Cleaning</h4>
                </div>
                <p className="text-gray-700 mb-4">Typical range: <strong>$3-$6 per square foot</strong></p>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <p className="font-bold text-gray-900 mb-1">5x8 Rug (40 sq ft)</p>
                    <p className="text-2xl font-bold text-blue-600">$120 - $240</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <p className="font-bold text-gray-900 mb-1">8x10 Rug (80 sq ft)</p>
                    <p className="text-2xl font-bold text-blue-600">$240 - $480</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-blue-200">
                    <p className="font-bold text-gray-900 mb-1">9x12 Rug (108 sq ft)</p>
                    <p className="text-2xl font-bold text-blue-600">$324 - $648</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4 italic">Best for: Machine-made, synthetic, or durable wool rugs</p>
              </div>

              {/* Off-Site Pricing */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 relative">
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">RECOMMENDED</div>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-8 h-8 text-amber-600" />
                  <h4 className="text-xl font-bold text-gray-900">Off-Site Plant Cleaning</h4>
                </div>
                <p className="text-gray-700 mb-4">Typical range: <strong>$5-$12 per square foot</strong> (varies by fiber)</p>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="font-bold text-gray-900 mb-1">5x8 Rug (40 sq ft)</p>
                    <p className="text-2xl font-bold text-amber-600">$200 - $480</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="font-bold text-gray-900 mb-1">8x10 Rug (80 sq ft)</p>
                    <p className="text-2xl font-bold text-amber-600">$400 - $960</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="font-bold text-gray-900 mb-1">9x12 Rug (108 sq ft)</p>
                    <p className="text-2xl font-bold text-amber-600">$540 - $1,296</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4 italic">Best for: Persian, Oriental, silk, antique, or valuable rugs</p>
              </div>
            </div>
          </div>

          {/* Additional Services */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Additional Services</h3>
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Free Pick-Up & Delivery</p>
                        <p className="text-sm text-gray-600">Within Houston metro area</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Fiber Protection: $1-$2/sq ft</p>
                        <p className="text-sm text-gray-600">Stain and soil resistance treatment</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Pet Odor Treatment: $50-$150</p>
                        <p className="text-sm text-gray-600">Enzyme treatment for urine</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Moth Treatment: $75-$200</p>
                        <p className="text-sm text-gray-600">For moth-damaged rugs</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Fringe Cleaning: Included</p>
                        <p className="text-sm text-gray-600">Brightening and restoration</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Rush Service: +25%</p>
                        <p className="text-sm text-gray-600">Expedited turnaround</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* How to Get Quote */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Get Your Exact Price Quote</h3>
            <p className="text-lg mb-6 opacity-90">
              Text or email us photos of your rug, and we'll provide a detailed quote within hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-700 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Camera className="w-5 h-5" />
                Get Instant Quote
              </Link>
            </div>
            <p className="mt-4 text-sm opacity-75">
              Email photos to: dirtfreecarpet@ymail.com
            </p>
          </div>
        </div>
      </section>

      {/* 8. RUG CARE & MAINTENANCE */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Rug Care & Maintenance Tips
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Extend your rug's lifespan and protect your investment with proper care between professional cleanings
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Regular Maintenance */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <RefreshCw className="w-6 h-6 text-blue-600" />
                Regular Maintenance
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Vacuum Weekly (Without Beater Bar)</p>
                    <p className="text-sm text-gray-600">Turn off rotating brush or use suction-only mode. Beater bars can damage delicate fibers. Vacuum in direction of pile.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Rotate Rugs Every 6-12 Months</p>
                    <p className="text-sm text-gray-600">Ensures even wear and fading. High-traffic areas wear faster.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Protect from Direct Sunlight</p>
                    <p className="text-sm text-gray-600">UV rays fade natural dyes. Use window treatments or UV film. Rotate rugs to balance any fading.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Use Rug Pads</p>
                    <p className="text-sm text-gray-600">Prevents slipping, adds cushioning, reduces wear, improves comfort. Choose breathable pads (not rubber for hardwood).</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Spot Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="w-6 h-6 text-amber-600" />
                Spot Cleaning Spills
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold text-xl flex-shrink-0">1.</span>
                  <div>
                    <p className="font-bold">Act Immediately</p>
                    <p className="text-sm text-gray-600">The faster you respond, the better. Blot (don't rub) with white cloth.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold text-xl flex-shrink-0">2.</span>
                  <div>
                    <p className="font-bold">Blot, Don't Rub</p>
                    <p className="text-sm text-gray-600">Rubbing spreads stain and damages fibers. Blot from outside in to prevent spreading.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold text-xl flex-shrink-0">3.</span>
                  <div>
                    <p className="font-bold">Use Cool Water First</p>
                    <p className="text-sm text-gray-600">Try plain water before using any cleaners. Heat can set protein stains.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-600 font-bold text-xl flex-shrink-0">4.</span>
                  <div>
                    <p className="font-bold">Test Any Cleaner First</p>
                    <p className="text-sm text-gray-600">Test in inconspicuous area. Never use bleach, harsh chemicals, or vinegar on wool/silk.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-red-700">When in Doubt, Call Us</p>
                    <p className="text-sm text-gray-600">For valuable rugs, DIY cleaning can cause permanent damage. Professional treatment is safer.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Storage Tips */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-6 h-6 text-purple-600" />
                Proper Storage
              </h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>• <strong>Clean before storage:</strong> Soil and stains attract moths and insects</li>
                <li>• <strong>Roll, don't fold:</strong> Rolling prevents creases. Roll with pile facing in.</li>
                <li>• <strong>Wrap in breathable material:</strong> Use cotton sheets or paper. Never plastic (traps moisture).</li>
                <li>• <strong>Store in cool, dry, dark place:</strong> Avoid attics (hot) and basements (damp).</li>
                <li>• <strong>Use moth repellent:</strong> Cedar or moth crystals (keep away from direct contact).</li>
                <li>• <strong>Check periodically:</strong> Unroll and inspect every 6 months.</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border-2 border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-green-600" />
                Professional Cleaning Schedule
              </h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li>• <strong>High-traffic areas:</strong> Every 12-18 months</li>
                <li>• <strong>Moderate traffic:</strong> Every 2-3 years</li>
                <li>• <strong>Low traffic / decorative:</strong> Every 3-5 years</li>
                <li>• <strong>Pets:</strong> Every 12-18 months (or more with accidents)</li>
                <li>• <strong>Allergies/asthma:</strong> Every 12 months to remove allergens</li>
                <li>• <strong>Antique/valuable:</strong> Every 2-3 years minimum (prevents soil buildup damage)</li>
              </ul>
            </div>
          </div>

          {/* Signs & What Shortens Life */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                Signs Your Rug Needs Cleaning
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>✓ Colors look dull or dingy</li>
                <li>✓ Rug feels stiff or crunchy</li>
                <li>✓ Visible soil in traffic lanes</li>
                <li>✓ Odors (musty, pet, general staleness)</li>
                <li>✓ Allergies worsening</li>
                <li>✓ It's been more than 2-3 years</li>
              </ul>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                What Shortens Rug Lifespan
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>✗ Never cleaning (embedded soil is abrasive)</li>
                <li>✗ Using beater bar vacuums on delicate rugs</li>
                <li>✗ Leaving spills untreated</li>
                <li>✗ Direct sunlight exposure</li>
                <li>✗ Improper cleaning by non-specialists</li>
                <li>✗ Not using rug pads</li>
                <li>✗ Storing in damp or unventilated areas</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-700">
              Common questions about area rug and Oriental rug cleaning
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How do I know if my rug needs off-site cleaning or in-home is okay?",
                a: "Off-site is recommended for: Persian, Oriental, Turkish, or any hand-knotted rug; silk or delicate fibers; antique or valuable rugs ($1,000+); heavily soiled or pet-affected rugs. In-home works for: machine-made or synthetic rugs; durable wool rugs in good condition; light maintenance cleaning."
              },
              {
                q: "How long does off-site cleaning take?",
                a: "Typically 7-14 days, depending on the rug's thickness, fiber type, and drying time. Silk and thick wool rugs take longer to dry safely. Rush service available for additional fee."
              },
              {
                q: "Is off-site cleaning safe? Will my rug shrink or get damaged?",
                a: "Yes, it's the safest method for fine rugs. We control temperature, humidity, and drying to prevent shrinkage. We've cleaned thousands of rugs with a perfect safety record. In-home cleaning actually has MORE risk of damage due to uncontrolled drying."
              },
              {
                q: "Can you clean silk rugs?",
                a: "Yes! Silk is our specialty. Silk requires hand-washing with cool water, pH-neutral solutions, and flat drying. Off-site cleaning is ESSENTIAL for silk rugs - in-home cleaning will damage them."
              },
              {
                q: "What if my rug has pet urine or odor?",
                a: "We treat pet contamination with enzyme solutions that break down urine crystals and odor molecules. Off-site cleaning is best because we can treat both front AND back of the rug, plus the immersion wash removes all contamination."
              },
              {
                q: "Do you offer pick-up and delivery?",
                a: "Yes! Free pick-up and delivery within the greater Houston area (Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring, Tomball). We schedule at your convenience."
              },
              {
                q: "How much does rug cleaning cost?",
                a: "In-home: $3-$6 per square foot. Off-site: $5-$12 per square foot (varies by fiber type and condition). Example: 8x10 rug (80 sq ft) = $240-$960 depending on method and fiber. We provide exact quotes after seeing photos or inspecting your rug."
              },
              {
                q: "How often should I have my rug professionally cleaned?",
                a: "High-traffic areas: every 12-18 months. Moderate traffic: every 2-3 years. Low traffic: every 3-5 years. Pets: every 12-18 months. Regular cleaning prevents soil buildup that wears fibers."
              },
              {
                q: "Can you remove all stains?",
                a: "Most stains can be removed or significantly improved, but some (like permanent dye transfer, bleach damage, or set-in oxidized stains) may be permanent. The sooner you treat a stain, the better. We'll always do a thorough evaluation and set realistic expectations."
              },
              {
                q: "Will cleaning fade my rug's colors?",
                a: "No - proper cleaning actually RESTORES color vibrancy by removing soil that dulls appearance. We test dyes before cleaning and use pH-balanced solutions. Fading is caused by sunlight and age, not proper cleaning."
              },
              {
                q: "What's the difference between Persian and Oriental rugs?",
                a: "\"Persian rugs\" specifically come from Iran (Persia). \"Oriental rugs\" is a broader term for hand-knotted rugs from Asia, including Iran, Turkey, Pakistan, India, Afghanistan, China, and Caucasus regions. All Persian rugs are Oriental rugs, but not all Oriental rugs are Persian."
              },
              {
                q: "Can you clean antique or valuable rugs?",
                a: "Yes! Antiques are our specialty. We use ultra-gentle hand-washing for fragile rugs. Many antique rugs have delicate fibers, unstable dyes, and dry rot - we adjust our methods accordingly. We've cleaned museum-quality pieces."
              },
              {
                q: "Do I need to move furniture?",
                a: "For in-home cleaning, we'll move light furniture. For off-site cleaning, we roll up the rug and remove it (furniture stays in place). When we deliver back, we'll place the rug under furniture for you."
              },
              {
                q: "What about water damage or flooding?",
                a: "Time is critical! Call immediately. We can extract water, dry, and clean rugs affected by flooding. If left wet for 24-48 hours, rugs can develop mold, mildew, dye bleeding, and dry rot. Off-site cleaning is best for water-damaged rugs."
              },
              {
                q: "Can you repair rugs?",
                a: "We partner with expert rug repair specialists for fringe replacement, reweaving, binding, and other repairs. We can coordinate cleaning and repairs for one-stop service."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-blue-300 transition-colors">
                <h3 className="font-bold text-lg text-gray-900 mb-3">
                  Q: {faq.q}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  <strong className="text-blue-600">A:</strong> {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 mb-6 font-semibold">
              Have more questions? We're happy to help!
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-700">
              Trusted with Houston's most valuable rugs for over 35 years
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah M.",
                location: "Katy, TX",
                rug: "Antique Persian Tabriz",
                text: "I inherited a 70-year-old Persian Tabriz from my grandmother. I was terrified to have it cleaned, but Dirt Free treated it like a museum piece. The before/after photos were incredible - colors I didn't even know existed came back to life. Worth every penny."
              },
              {
                name: "James P.",
                location: "The Woodlands, TX",
                rug: "Silk Oriental Rug",
                text: "We have a $15,000 silk rug from Turkey. After getting quotes from several places, only Dirt Free knew to recommend hand-washing and off-site cleaning. Other companies wanted to clean it in-home, which would have destroyed it. True specialists."
              },
              {
                name: "Maria G.",
                location: "Sugar Land, TX",
                rug: "Multiple Rugs",
                text: "We had 3 Persian rugs cleaned - one with severe pet urine damage. The pet odor is COMPLETELY gone, and the rugs look brand new. The free pick-up and delivery made it so easy. Will never use anyone else."
              },
              {
                name: "Robert & Linda T.",
                location: "Houston, TX",
                rug: "Antique Heriz",
                text: "Our 100-year-old Heriz was filthy and had moth damage. They coordinated cleaning and repair, and it's now the centerpiece of our living room again. The expertise and care were evident in every step. Highly recommend for valuable rugs."
              },
              {
                name: "David K.",
                location: "Cypress, TX",
                rug: "Turkish Kilim",
                text: "I appreciated the honest consultation. They explained why my kilim needed a different cleaning method than standard rugs, and the results proved they knew what they were doing. Transparent pricing, expert service."
              },
              {
                name: "Jennifer L.",
                location: "Pearland, TX",
                rug: "Contemporary Designer Rug",
                text: "Even though my rug wasn't an antique, they treated it with the same care. The dusting process alone removed so much dirt I didn't know was there. My rug feels soft again and the colors are vibrant. Amazing service."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-blue-200 pt-3">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-sm text-blue-600 font-semibold mt-1">{testimonial.rug}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. SERVICE AREAS */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-slate-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Serving Greater Houston Area
            </h2>
            <p className="text-xl text-gray-700">
              Free pick-up and delivery for area rug cleaning
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {[
              { name: "Houston", icon: <MapPin className="w-6 h-6" /> },
              { name: "Katy", icon: <MapPin className="w-6 h-6" /> },
              { name: "Sugar Land", icon: <MapPin className="w-6 h-6" /> },
              { name: "Cypress", icon: <MapPin className="w-6 h-6" /> },
              { name: "The Woodlands", icon: <MapPin className="w-6 h-6" /> },
              { name: "Pearland", icon: <MapPin className="w-6 h-6" /> },
              { name: "Spring", icon: <MapPin className="w-6 h-6" /> },
              { name: "Tomball", icon: <MapPin className="w-6 h-6" /> }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-gray-200 text-center hover:border-blue-300 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 text-white">
                  {area.icon}
                </div>
                <p className="font-bold text-gray-900">{area.name}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl p-8 border-2 border-gray-200 text-center">
            <Truck className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Free Pick-Up & Delivery</h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
              We come to you! Schedule a convenient time for us to pick up your rug, and we'll deliver it back clean and fresh. No driving, no hassle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Schedule Pick-Up
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHY CHOOSE US */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Why Choose Dirt Free for Your Fine Rugs?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              When you entrust us with your valuable rugs, you get specialists who truly understand what makes each piece unique
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200 text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">35+ Years Experience</h3>
              <p className="text-gray-700">
                Since 1990, we've specialized in fine rug care. We've seen it all - antique Persians, delicate silks, tribal treasures. Your rug is in expert hands.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-200 text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">True Rug Specialists</h3>
              <p className="text-gray-700">
                We're not carpet cleaners who "also do rugs." Area rug cleaning is a core specialty. We understand fiber types, construction methods, dye stability, and cultural origins.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-8 border-2 border-green-200 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Off-Site Plant Facility</h3>
              <p className="text-gray-700">
                Our climate-controlled facility allows for immersion washing, comprehensive dusting, controlled drying, and hand-washing - services impossible to replicate in-home.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200 text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fiber-Specific Methods</h3>
              <p className="text-gray-700">
                We don't use one-size-fits-all cleaning. Wool gets different treatment than silk. Viscose requires special handling. We adapt to YOUR rug's needs.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200 text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Investment Protection</h3>
              <p className="text-gray-700">
                Your rugs are valuable - financially and sentimentally. We treat each piece as an art object, using methods that preserve value and extend lifespan by decades.
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-8 border-2 border-indigo-200 text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Free Pick-Up & Delivery</h3>
              <p className="text-gray-700">
                We make it easy. Schedule a pick-up, and we handle everything. You get your rug back clean, fresh, and beautiful - delivered right to your door.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Sparkles className="w-20 h-20 mx-auto mb-4 opacity-90" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Your Fine Rugs Deserve Expert Care
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95 leading-relaxed">
            Protect your investment. Preserve your family heirlooms. Trust Houston's rug cleaning specialists with over 35 years of expertise.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30">
              <CheckCircle className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-lg mb-2">Persian & Oriental Specialists</p>
              <p className="text-sm opacity-90">Expert care for hand-knotted masterpieces</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30">
              <CheckCircle className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-lg mb-2">Off-Site Plant Cleaning</p>
              <p className="text-sm opacity-90">Deep cleaning in controlled facility</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30">
              <CheckCircle className="w-12 h-12 mx-auto mb-3" />
              <p className="font-bold text-lg mb-2">Free Pick-Up & Delivery</p>
              <p className="text-sm opacity-90">Convenient service across Houston</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-amber-700 font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-2xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-2xl"
            >
              <Camera className="w-6 h-6" />
              Get Free Quote
            </Link>
          </div>

          <div className="space-y-2 opacity-90">
            <p className="text-lg font-semibold">Call or Text: (713) 730-2782</p>
            <p className="text-lg font-semibold">Email: dirtfreecarpet@ymail.com</p>
            <p className="text-sm">Serving Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring & Tomball</p>
          </div>
        </div>
      </section>
    </div>
  )
}
