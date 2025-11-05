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
  Droplet,
  AlertTriangle,
  Camera,
  Clock,
  DollarSign,
  Package,
  Target,
  RefreshCw,
  Zap,
  MapPin,
  Truck,
  Home,
  Building2,
  Heart,
  TrendingUp,
  Flame,
  Wind,
  ThermometerSun,
  Scissors,
  Wrench
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Natural Stone Cleaning & Restoration Houston | Marble, Travertine | Dirt Free',
  description: 'Expert natural stone cleaning and restoration in Houston. Marble, travertine, limestone, granite, slate care. Patented 6-step process. Chemical-free. Professional sealing with DFC Seal. Call (713) 730-2782',
  keywords: 'natural stone cleaning Houston, marble restoration, travertine cleaning, limestone care, granite polishing, marble floor polishing Houston, stone sealing, stone honing, Katy stone cleaning',
  openGraph: {
    title: 'Natural Stone Restoration - Houston - Dirt Free',
    description: 'Patented 6-step process. Chemical-free. Professional sealing. 35+ years stone expertise.',
    type: 'website',
  },
}

export default function NaturalStoneCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Natural Stone Cleaning and Restoration",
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
            "description": "Expert natural stone cleaning and restoration for marble, travertine, limestone, granite, and slate. Patented 6-step process with chemical-free Super Water technology and professional DFC Seal.",
            "offers": [
              {
                "@type": "Offer",
                "name": "Natural Stone Cleaning",
                "description": "Professional deep cleaning with chemical-free Super Water and DFC Seal protection"
              },
              {
                "@type": "Offer",
                "name": "Stone Restoration",
                "description": "Complete honing, polishing, and sealing to restore like-new appearance"
              }
            ]
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-stone-50 via-amber-50 to-orange-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6 border border-stone-200">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-bold text-gray-900">Stone Specialists Since 1990</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-gray-900">
                Natural Stone Cleaning & Restoration in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-6 text-gray-700 font-semibold">
                Expert Care for Marble, Travertine, Limestone, Granite & Slate
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Chemical-Free "Super Water" Technology</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Patented 6-Step Restoration Process</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Professional Sealing with DFC Seal</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg text-gray-700 font-medium">Prevent Etching, Staining & Dulling</span>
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
                  Stone Specialists
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md text-sm font-bold border border-gray-200">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  Patented Process
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
              </div>

              <p className="mt-4 text-gray-600 font-semibold">
                Free Stone Assessment • Serving Houston Since 1990
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-gradient-to-br from-stone-100 to-amber-100 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white">
                <div className="text-center text-gray-600 p-8">
                  <Sparkles className="w-32 h-32 mx-auto mb-4 text-amber-600" />
                  <p className="text-sm font-semibold">Hero Image: Beautiful marble or travertine floor</p>
                  <p className="text-xs">(Elegant home with natural stone or before/after)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE STONE DIFFERENCE SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full mb-4 border border-red-200">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-bold text-gray-900">Critical Information</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Natural Stone Isn't Tile - It Requires Specialized Expertise
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Why Your Beautiful Stone Floors Demand Expert Care
            </p>
          </div>

          {/* Introduction */}
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              When you invested in natural stone flooring - marble, travertine, limestone, granite, or slate - you chose timeless beauty and luxury. But natural stone is fundamentally different from ceramic or porcelain tile, and requires completely different care and expertise.
            </p>
            <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
              <p className="font-bold text-lg text-gray-900 mb-2">The Stone Reality: It's a Living Material</p>
              <p className="text-gray-700">
                Natural stone is porous, reactive, and sensitive. It's not man-made tile that can withstand harsh chemicals. It's a natural material formed over millions of years, and it responds to everything that touches it.
              </p>
            </div>
          </div>

          {/* Critical Differences Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Ceramic/Porcelain Tile */}
            <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Ceramic/Porcelain Tile</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Man-made, non-porous material</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Chemically inert (doesn't react)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Hard, durable surface</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Can handle acidic cleaners</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Stain-resistant</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Standard cleaning methods work fine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Grout is the concern, not tile</span>
                </li>
              </ul>
            </div>

            {/* Natural Stone */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 relative">
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                REQUIRES EXPERTISE
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Natural Stone</h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Porous</strong> - absorbs liquids and stains</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Chemically reactive</strong> (especially limestone-based)</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Softer surface</strong> (varies by stone type)</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>DAMAGED by acidic cleaners</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Stains easily</strong> if unsealed</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Requires pH-neutral solutions</strong> only</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Stone itself is the concern</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* What Makes Stone Vulnerable */}
          <div className="space-y-8">
            {/* Porosity */}
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplet className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">1. Porosity - The Hidden Problem</h3>
                  <p className="text-gray-700">Natural stone has microscopic pores that act like sponges:</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Absorbs spills (wine, coffee, juice, oils)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Traps dirt and grime</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Holds moisture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>Creates staining from within</span>
                </li>
              </ul>
              <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                <p className="font-bold text-green-800">Solution:</p>
                <p className="text-gray-700">Professional sealing closes pores and prevents absorption</p>
              </div>
            </div>

            {/* Chemical Reactivity */}
            <div className="bg-red-50 rounded-xl p-8 border-2 border-red-300 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">2. Chemical Reactivity - The Biggest Danger</h3>
                  <p className="text-gray-700">Limestone-based stones (marble, travertine, limestone) are calcium carbonate - they literally dissolve in acid:</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 mb-4 border-2 border-red-200">
                <p className="font-bold text-red-800 text-lg mb-3">Common Household Products That DESTROY Stone:</p>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Vinegar (acid = instant etching)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Lemon or citrus cleaners (acid)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Most bathroom cleaners (acidic)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Many "all-purpose" cleaners (pH problems)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Windex or glass cleaners (ammonia damages)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-red-600 text-xl">❌</span>
                    <span className="text-gray-700">Bleach (etches and discolors)</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-4">
                <strong>What Happens:</strong> Dull spots (etching) that look like stains but are actually surface damage - PERMANENT unless professionally restored.
              </p>

              <div className="bg-red-100 px-4 py-3 rounded-lg border-2 border-red-300">
                <p className="font-bold text-red-900">
                  We've seen it countless times: Homeowner uses popular store-bought cleaner, destroys $15,000 marble floor. The damage is permanent without professional restoration.
                </p>
              </div>
            </div>

            {/* Investment Value */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">4. Investment Value - The Stakes Are High</h3>
                  <p className="text-gray-700">Consider your investment:</p>
                </div>
              </div>
              <div className="space-y-3 text-gray-700">
                <p><strong>Natural stone:</strong> $8-$50+ per sq ft installed</p>
                <p><strong>1,000 sq ft stone floor:</strong> $8,000-$50,000 investment</p>
                <p><strong>Wrong cleaner:</strong> Permanent damage in seconds</p>
                <p><strong>Improper maintenance:</strong> Costly restoration needed</p>
              </div>
              <div className="mt-6 bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                <p className="font-bold text-green-800 text-lg">Your stone should last generations - with proper care.</p>
              </div>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">The Bottom Line:</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-6">
              Your natural stone floors are beautiful and luxurious (why you chose them), expensive and valuable (significant investment), delicate and reactive (require expertise), and long-lasting IF properly maintained (generations).
            </p>
            <p className="text-xl font-bold text-amber-400">
              You can't treat stone like tile. You need specialists who understand stone chemistry, proper pH solutions, sealing requirements, and restoration techniques.
            </p>
            <p className="text-lg mt-4 font-semibold">We're those specialists.</p>
          </div>
        </div>
      </section>

      {/* 3. TYPES OF STONE WE CARE FOR SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-stone-50 via-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4 border border-amber-300">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-bold text-gray-900">Complete Stone Expertise</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Expertise Across All Natural Stone Types
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Different stones have different characteristics, vulnerabilities, and care requirements. We know them all.
            </p>
          </div>

          {/* Limestone-Based Stones (Most Vulnerable) */}
          <div className="mb-12">
            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-xl mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Limestone-Based Stones (Most Common, Most Vulnerable)</h3>
              <p className="text-gray-700">
                These stones are composed of calcium carbonate - they react with acids and require the most careful attention. They're also the most popular for their beauty.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Marble */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-200 rounded-xl flex items-center justify-center mb-4 border-2 border-gray-300">
                  <Sparkles className="w-8 h-8 text-gray-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Marble</h4>
                <p className="text-sm font-bold text-amber-600 mb-4">The Luxury Stone</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Characteristics:</p>
                    <p className="text-gray-700 text-sm">Elegant veining, polished shine, timeless appeal</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Vulnerabilities:</p>
                    <p className="text-red-600 text-sm font-semibold">HIGHLY acid-sensitive, etches easily, porous, scratches</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Common Uses:</p>
                    <p className="text-gray-700 text-sm">Entryways, living areas, bathrooms, commercial lobbies</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Investment:</p>
                    <p className="text-gray-700 text-sm">$15-$50/sq ft installed</p>
                  </div>
                </div>

                <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                  <p className="text-xs font-bold text-amber-900">Most popular but requires the most care</p>
                </div>
              </div>

              {/* Travertine */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mb-4 border-2 border-amber-300">
                  <Target className="w-8 h-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Travertine</h4>
                <p className="text-sm font-bold text-amber-600 mb-4">The Popular Stone</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Characteristics:</p>
                    <p className="text-gray-700 text-sm">Natural holes/pitting, earth tones, textured surface</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Vulnerabilities:</p>
                    <p className="text-red-600 text-sm font-semibold">Very porous (holes), acid-sensitive, stains easily</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Common Uses:</p>
                    <p className="text-gray-700 text-sm">Floors, showers, outdoor areas, commercial spaces</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Investment:</p>
                    <p className="text-gray-700 text-sm">$8-$25/sq ft installed</p>
                  </div>
                </div>

                <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                  <p className="text-xs font-bold text-amber-900">Holes trap dirt - requires professional extraction</p>
                </div>
              </div>

              {/* Limestone */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-stone-100 to-stone-200 rounded-xl flex items-center justify-center mb-4 border-2 border-stone-300">
                  <Home className="w-8 h-8 text-stone-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Limestone</h4>
                <p className="text-sm font-bold text-amber-600 mb-4">The Natural Stone</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Characteristics:</p>
                    <p className="text-gray-700 text-sm">Matte finish, subtle patterns, soft appearance</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Vulnerabilities:</p>
                    <p className="text-red-600 text-sm font-semibold">Very porous, soft, acid-reactive, stains easily</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Common Uses:</p>
                    <p className="text-gray-700 text-sm">Floors, walls, fireplaces, outdoor patios</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Investment:</p>
                    <p className="text-gray-700 text-sm">$10-$30/sq ft installed</p>
                  </div>
                </div>

                <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                  <p className="text-xs font-bold text-amber-900">Softest stone - needs extra protection</p>
                </div>
              </div>
            </div>
          </div>

          {/* Non-Limestone Stones (More Durable) */}
          <div className="mb-12">
            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-xl mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Non-Limestone Stones (More Durable)</h3>
              <p className="text-gray-700">
                These igneous and metamorphic stones are harder and less reactive - but still benefit greatly from professional care and sealing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Granite */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Granite</h4>
                <p className="text-sm font-bold text-green-600 mb-4">The Durable Stone</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Characteristics:</p>
                    <p className="text-gray-700 text-sm">Hard igneous rock, speckled appearance, polished shine</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Vulnerabilities:</p>
                    <p className="text-gray-700 text-sm">Still porous (needs sealing), can stain, dulls over time</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Common Uses:</p>
                    <p className="text-gray-700 text-sm">Countertops, floors, commercial buildings, monuments</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Investment:</p>
                    <p className="text-gray-700 text-sm">$12-$40/sq ft installed</p>
                  </div>
                </div>

                <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                  <p className="text-xs font-bold text-green-900">More forgiving but still benefits from professional care</p>
                </div>
              </div>

              {/* Slate */}
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-800 rounded-xl flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Slate</h4>
                <p className="text-sm font-bold text-green-600 mb-4">The Textured Stone</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Characteristics:</p>
                    <p className="text-gray-700 text-sm">Metamorphic rock, layered texture, natural cleft surface</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Vulnerabilities:</p>
                    <p className="text-gray-700 text-sm">Texture traps dirt, can flake/delaminate, needs sealing</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Common Uses:</p>
                    <p className="text-gray-700 text-sm">Entryways, outdoor areas, showers, backsplashes</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">Investment:</p>
                    <p className="text-gray-700 text-sm">$8-$20/sq ft installed</p>
                  </div>
                </div>

                <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                  <p className="text-xs font-bold text-green-900">Texture requires specialized cleaning techniques</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specialty Stones */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">We Also Care For:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                <p className="font-bold text-gray-900">Sandstone</p>
                <p className="text-xs text-gray-600 mt-1">Sedimentary, very porous</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                <p className="font-bold text-gray-900">Soapstone</p>
                <p className="text-xs text-gray-600 mt-1">Soft, dense, unique</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                <p className="font-bold text-gray-900">Quartzite</p>
                <p className="text-xs text-gray-600 mt-1">Very hard, durable</p>
              </div>
              <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                <p className="font-bold text-gray-900">Terrazzo</p>
                <p className="text-xs text-gray-600 mt-1">Composite stone/chips</p>
              </div>
            </div>
          </div>

          {/* Not Sure What Stone You Have? */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8 text-center">
            <Camera className="w-16 h-16 mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-bold mb-4">Not Sure What Stone You Have?</h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              We can identify it! Send us a photo or schedule a free on-site assessment. We'll identify your stone type, assess its condition, and recommend the right care approach.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-50 transition-colors"
            >
              <Camera className="w-5 h-5" />
              Get Free Stone Assessment
            </Link>
          </div>
        </div>
      </section>

      {/* 4. COMMON STONE PROBLEMS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full mb-4 border border-red-200">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-bold text-gray-900">Know the Warning Signs</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Common Natural Stone Problems We Fix
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Recognizing these issues early can save your investment. We restore all of them.
            </p>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Etching */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200 relative">
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                #1 PROBLEM
              </div>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Etching (Dull Spots)</h3>
                  <p className="text-sm font-bold text-red-600 mb-3">Acid Damage to Surface</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Is:</p>
                  <p className="text-gray-700">Dull, lighter spots or rings where acid has chemically reacted with and dissolved the stone's polished surface. Looks like a stain but it's surface damage.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Common Causes:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Vinegar, lemon juice, wine, orange juice</li>
                    <li>• Acidic bathroom/kitchen cleaners</li>
                    <li>• Tomato sauce, soft drinks, coffee</li>
                    <li>• Wrong cleaning products</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Our Solution:</p>
                  <p className="text-gray-700">Professional honing and re-polishing to restore the surface. We use diamond abrasives to remove the damaged layer and restore shine.</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-lg border-2 border-red-300">
                <p className="text-sm font-bold text-red-900">⚠️ DIY polishing compounds usually make it worse. Requires professional restoration.</p>
              </div>
            </div>

            {/* Staining */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Droplet className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Staining (Deep Discoloration)</h3>
                  <p className="text-sm font-bold text-purple-600 mb-3">Absorption Into Pores</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Is:</p>
                  <p className="text-gray-700">Dark spots or discoloration where liquids have absorbed into the stone's pores. Not surface damage - it's IN the stone.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Common Types:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• <strong>Organic:</strong> Coffee, wine, food, leaves</li>
                    <li>• <strong>Oil-based:</strong> Grease, cooking oil, cosmetics</li>
                    <li>• <strong>Rust:</strong> Metal objects, water with iron</li>
                    <li>• <strong>Biological:</strong> Mold, mildew, algae</li>
                    <li>• <strong>Water stains:</strong> Hard water deposits</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Our Solution:</p>
                  <p className="text-gray-700">Poultice treatments that draw stains out from deep in the stone, plus proper sealing to prevent future staining.</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-lg border-2 border-purple-300">
                <p className="text-sm font-bold text-purple-900">✓ Most stains can be removed with professional treatment and time.</p>
              </div>
            </div>

            {/* Dullness */}
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-8 border-2 border-gray-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gray-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Wind className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Dullness & Lost Shine</h3>
                  <p className="text-sm font-bold text-gray-600 mb-3">Wear and Tear Over Time</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Is:</p>
                  <p className="text-gray-700">Stone that once shined now looks flat, dull, or cloudy. Natural wear from foot traffic, or buildup from improper cleaning.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Common Causes:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Foot traffic wearing down polish</li>
                    <li>• Dirt and grit acting like sandpaper</li>
                    <li>• Soap scum or cleaner buildup</li>
                    <li>• Micro-scratches accumulating</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Our Solution:</p>
                  <p className="text-gray-700">Professional cleaning to remove buildup, honing to remove scratches, re-polishing to restore original shine and luster.</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-lg border-2 border-gray-300">
                <p className="text-sm font-bold text-gray-900">✓ We can restore that showroom shine - even on very old stone.</p>
              </div>
            </div>

            {/* Scratches & Chips */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-8 border-2 border-amber-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Scissors className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Scratches, Chips & Cracks</h3>
                  <p className="text-sm font-bold text-amber-600 mb-3">Physical Damage</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Is:</p>
                  <p className="text-gray-700">Surface scratches, chips at edges, hairline cracks, or broken corners from impacts or dropped objects.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Common Causes:</p>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Dragged furniture or appliances</li>
                    <li>• Dropped heavy objects</li>
                    <li>• Pet claws (especially slate)</li>
                    <li>• Grit under shoes acting as abrasive</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Our Solution:</p>
                  <p className="text-gray-700">Light scratches: honing/polishing. Deep chips: professional filling and color-matching. Cracks: epoxy repair and stabilization.</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-lg border-2 border-amber-300">
                <p className="text-sm font-bold text-amber-900">✓ Most damage can be repaired invisibly with professional techniques.</p>
              </div>
            </div>
          </div>

          {/* Additional Problems */}
          <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Common Issues We Address:</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-8 h-8 text-blue-600" />
                  <h4 className="font-bold text-gray-900">Grout Discoloration</h4>
                </div>
                <p className="text-sm text-gray-700">Dirty, stained, or mismatched grout lines that detract from beautiful stone.</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-8 h-8 text-orange-600" />
                  <h4 className="font-bold text-gray-900">Lippage (Uneven Tiles)</h4>
                </div>
                <p className="text-sm text-gray-700">Tiles at different heights creating trip hazards and uneven appearance.</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <Wrench className="w-8 h-8 text-green-600" />
                  <h4 className="font-bold text-gray-900">Failed Sealer</h4>
                </div>
                <p className="text-sm text-gray-700">Old sealer breaking down, creating uneven absorption and staining issues.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-xl font-semibold text-gray-900 mb-6">
              See any of these problems on your stone floors?
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
            >
              Get Free Problem Assessment
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="mt-4 text-gray-600">We'll diagnose the issue and provide restoration options</p>
          </div>
        </div>
      </section>

      {/* 5. PATENTED 6-STEP PROCESS SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full mb-4 border border-purple-300">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-gray-900">Our Patented Methodology</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              The Dirt Free 6-Step Stone Restoration Process
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Developed over 35+ years, our patented process restores natural stone to like-new condition - safely, thoroughly, and beautifully.
            </p>
          </div>

          {/* Process Steps */}
          <div className="space-y-6 mb-12">
            {/* Step 1 */}
            <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">1</span>
                  </div>
                  <div className="w-20 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Camera className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Comprehensive Inspection & Assessment</h3>
                  <p className="text-gray-700 mb-4">
                    We start by identifying your exact stone type (marble, travertine, granite, etc.) and assessing its current condition. We inspect for etching, staining, scratches, chips, grout issues, and sealer condition.
                  </p>
                  <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                    <p className="text-sm font-bold text-blue-900">Why it matters: Different stones require different approaches. We test pH, porosity, and existing finish to customize our process for YOUR specific stone and problems.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl p-8 border-2 border-purple-200 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">2</span>
                  </div>
                  <div className="w-20 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Droplet className="w-8 h-8 text-purple-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Deep Cleaning with Chemical-Free "Super Water"</h3>
                  <p className="text-gray-700 mb-4">
                    Using our revolutionary Super Water technology (altered molecular restructured water), we deep clean your stone without any harsh chemicals, acids, or alkalis that could damage it. Our high-temperature extraction lifts embedded dirt from pores.
                  </p>
                  <div className="bg-purple-50 px-4 py-3 rounded-lg border border-purple-200">
                    <p className="text-sm font-bold text-purple-900">Why it matters: Traditional cleaners can etch or damage stone. Super Water is 100% safe for all stone types while being MORE effective than chemical cleaners.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl p-8 border-2 border-pink-200 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">3</span>
                  </div>
                  <div className="w-20 h-16 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Target className="w-8 h-8 text-pink-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Targeted Stain Removal (Poultice Process)</h3>
                  <p className="text-gray-700 mb-4">
                    For deep stains that have absorbed into the stone's pores, we apply professional poultice treatments. These specialized compounds draw stains out from deep within - like a magnet pulling contamination to the surface. Different poultices for different stain types (organic, oil, rust, etc.).
                  </p>
                  <div className="bg-pink-50 px-4 py-3 rounded-lg border border-pink-200">
                    <p className="text-sm font-bold text-pink-900">Why it matters: Surface cleaning can't remove deep stains. Poultice treatments work at the molecular level to extract stains that have penetrated into porous stone.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl p-8 border-2 border-orange-200 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">4</span>
                  </div>
                  <div className="w-20 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                    <RefreshCw className="w-8 h-8 text-orange-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Honing (Surface Refinishing)</h3>
                  <p className="text-gray-700 mb-4">
                    Using professional-grade diamond abrasive pads in graduated grits, we hone the stone surface to remove etching, scratches, and imperfections. This process literally removes the damaged top layer of stone to reveal fresh, undamaged material underneath. We work through progressively finer grits to create a perfectly smooth surface.
                  </p>
                  <div className="bg-orange-50 px-4 py-3 rounded-lg border border-orange-200">
                    <p className="text-sm font-bold text-orange-900">Why it matters: Honing is the ONLY way to truly remove etching and scratches. No chemical or coating can fix surface damage - you must mechanically remove it.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-white rounded-xl p-8 border-2 border-amber-200 shadow-lg">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">5</span>
                  </div>
                  <div className="w-20 h-16 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-amber-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional Polishing (Shine Restoration)</h3>
                  <p className="text-gray-700 mb-4">
                    After honing creates a perfectly smooth surface, we polish the stone to your desired finish level - from satin/matte to high-gloss mirror shine. Using specialized polishing powders and pads, we bring out the stone's natural beauty and create that showroom luster. The result is breathtaking.
                  </p>
                  <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                    <p className="text-sm font-bold text-amber-900">Why it matters: Polishing reveals the stone's true color, pattern, and depth. A properly polished floor looks brand new - often better than when originally installed.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="bg-white rounded-xl p-8 border-2 border-green-200 shadow-lg relative">
              <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                CRITICAL STEP
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">6</span>
                  </div>
                  <div className="w-20 h-16 bg-green-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Professional Sealing with DFC Seal</h3>
                  <p className="text-gray-700 mb-4">
                    Finally, we apply our proprietary DFC Seal - a professional-grade penetrating sealer that bonds to the stone at the molecular level. Unlike store-bought topical sealers that sit on the surface, DFC Seal penetrates deep into the pores to create a protective barrier from within. It repels liquids, prevents staining, and makes maintenance easy.
                  </p>
                  <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200 mb-3">
                    <p className="text-sm font-bold text-green-900">Why it matters: Even perfectly cleaned and polished stone will stain and etch without proper sealing. Our DFC Seal provides years of protection - far superior to DIY products.</p>
                  </div>
                  <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                    <p className="text-sm font-bold text-blue-900">📋 Post-Service Care Instructions: We provide detailed guidance on proper pH-neutral cleaning products and maintenance schedule to keep your stone beautiful for years.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-8 text-center">
            <Sparkles className="w-16 h-16 mx-auto mb-4 text-amber-400" />
            <h3 className="text-2xl font-bold mb-4">The Result: Stone That Looks Brand New</h3>
            <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-6">
              Our 6-step process has been refined over 35+ years and thousands of stone floors. It's thorough, it's safe, it's effective, and it's backed by our satisfaction guarantee. We don't cut corners or skip steps - your stone deserves the complete process.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Schedule Your Restoration
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. SEALING & PROTECTION SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4 border border-green-300">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">Investment Protection</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Professional Sealing: The Key to Long-Lasting Stone
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Even perfectly cleaned and polished stone needs proper sealing to stay beautiful. Here's why it matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Why Sealing is Critical */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                Why Sealing is Critical
              </h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border border-red-200">
                  <p className="font-bold text-gray-900 mb-2">Unsealed Stone:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>❌ Absorbs spills instantly (coffee, wine, oil)</li>
                    <li>❌ Stains from within the pores</li>
                    <li>❌ Dulls faster from dirt absorption</li>
                    <li>❌ Harder to clean (dirt penetrates)</li>
                    <li>❌ Needs constant vigilance</li>
                  </ul>
                </div>
                <div className="bg-white rounded-lg p-4 border border-green-200">
                  <p className="font-bold text-gray-900 mb-2">Properly Sealed Stone:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>✅ Liquids bead up on surface</li>
                    <li>✅ Resists staining and etching</li>
                    <li>✅ Maintains shine longer</li>
                    <li>✅ Easy to clean and maintain</li>
                    <li>✅ Protected for years</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* What DFC Seal Does */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-blue-600" />
                What DFC Seal Does
              </h3>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-3">
                  <Droplet className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Penetrates Deep</p>
                    <p className="text-sm">Bonds to stone at molecular level, doesn't just coat the surface</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Creates Barrier</p>
                    <p className="text-sm">Fills pores to block liquid absorption while allowing vapor transmission</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Repels Liquids</p>
                    <p className="text-sm">Water, oil, and other liquids bead up instead of absorbing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Long-Lasting</p>
                    <p className="text-sm">Years of protection with proper maintenance (not months)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional vs DIY */}
          <div className="bg-gray-900 text-white rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Professional DFC Seal vs. Store-Bought Sealers</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-bold text-red-400 mb-3">❌ Store-Bought Sealers:</p>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Topical coating (sits on surface)</li>
                  <li>• Wears off quickly (3-6 months)</li>
                  <li>• Can look cloudy or uneven</li>
                  <li>• May trap moisture underneath</li>
                  <li>• Difficult to apply evenly</li>
                  <li>• Limited penetration</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-green-400 mb-3">✅ Professional DFC Seal:</p>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Penetrating sealer (bonds within)</li>
                  <li>• Lasts 3-5+ years with proper care</li>
                  <li>• Invisible, natural appearance</li>
                  <li>• Breathable (vapor escapes)</li>
                  <li>• Expert application ensures even coverage</li>
                  <li>• Deep molecular bonding</li>
                </ul>
              </div>
            </div>
          </div>

          {/* When Stone Needs Sealing */}
          <div className="bg-amber-50 rounded-xl p-8 border-2 border-amber-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">When Does Stone Need Sealing?</h3>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">After Installation</p>
                <p className="text-sm text-gray-700">New stone should be sealed immediately</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">After Restoration</p>
                <p className="text-sm text-gray-700">Cleaned/polished stone needs fresh sealer</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Droplet className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">When Failing Water Test</p>
                <p className="text-sm text-gray-700">Water absorbs instead of beading up</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border-2 border-amber-300">
              <p className="font-bold text-amber-900 text-center mb-3">Simple Water Bead Test:</p>
              <p className="text-gray-700 text-center">
                Sprinkle water on your stone. If it beads up, sealer is good. If it absorbs (darkens the stone), it's time to reseal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESTORATION VS CLEANING SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4 border border-blue-300">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Service Comparison</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Stone Restoration vs. Stone Cleaning: What's the Difference?
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Not all stone needs full restoration. We'll assess your situation and recommend the right service level.
            </p>
          </div>

          {/* Comparison Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Stone Cleaning */}
            <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Droplet className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Stone Cleaning</h3>
                  <p className="text-blue-600 font-bold">Maintenance Service</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Includes:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>✓ Deep cleaning with Super Water</li>
                    <li>✓ Dirt and grime extraction</li>
                    <li>✓ Grout cleaning</li>
                    <li>✓ Professional sealing with DFC Seal</li>
                    <li>✓ pH-neutral solutions only</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Best For:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Stone in good condition</li>
                    <li>• Regular maintenance (every 1-3 years)</li>
                    <li>• Preventative care</li>
                    <li>• No etching or scratches</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                <p className="text-sm font-bold text-blue-900">Think: "Deep clean and protect"</p>
              </div>
            </div>

            {/* Stone Restoration */}
            <div className="bg-white rounded-xl p-8 border-2 border-amber-200 shadow-lg relative">
              <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                MORE INTENSIVE
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-amber-600 rounded-xl flex items-center justify-center">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Stone Restoration</h3>
                  <p className="text-amber-600 font-bold">Corrective Service</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="font-bold text-gray-900 mb-2">What It Includes:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>✓ Everything in cleaning PLUS:</li>
                    <li>✓ Honing (removes etching/scratches)</li>
                    <li>✓ Polishing (restores shine)</li>
                    <li>✓ Poultice stain removal</li>
                    <li>✓ Chip/crack repair</li>
                    <li>✓ Surface refinishing</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-gray-900 mb-2">Best For:</p>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Dull, etched, or damaged stone</li>
                    <li>• Lost shine or luster</li>
                    <li>• Deep staining issues</li>
                    <li>• Neglected or old stone</li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                <p className="text-sm font-bold text-amber-900">Think: "Make it look brand new again"</p>
              </div>
            </div>
          </div>

          {/* Decision Helper */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Not Sure Which Service You Need?</h3>
            <p className="text-lg text-center mb-6 max-w-2xl mx-auto">
              We provide a FREE assessment to determine the right service for your stone's condition. We'll never upsell you on restoration if cleaning is sufficient - we'll give you an honest recommendation.
            </p>
            <div className="text-center">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-50 transition-colors"
              >
                <Camera className="w-5 h-5" />
                Get Free Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4 border border-green-300">
              <DollarSign className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">Transparent Pricing</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Natural Stone Service Pricing
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Priced per square foot based on service type and stone condition. Free assessment included.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Stone Cleaning Pricing */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-300 shadow-lg">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Stone Cleaning</h3>
                <p className="text-blue-600 font-bold">Maintenance Service</p>
              </div>
              <div className="bg-white rounded-lg p-6 mb-6 text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">$2-$4</p>
                <p className="text-gray-600">per square foot</p>
              </div>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Deep cleaning with Super Water</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Grout cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Professional DFC Seal application</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>No harsh chemicals</span>
                </li>
              </ul>
              <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                <p className="text-sm font-bold text-blue-900">Example: 500 sq ft = $1,000-$2,000</p>
              </div>
            </div>

            {/* Stone Restoration Pricing */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-8 border-2 border-amber-300 shadow-lg relative">
              <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                MOST POPULAR
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Stone Restoration</h3>
                <p className="text-amber-600 font-bold">Complete Service</p>
              </div>
              <div className="bg-white rounded-lg p-6 mb-6 text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">$5-$10+</p>
                <p className="text-gray-600">per square foot</p>
              </div>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Everything in Cleaning PLUS:</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Honing (removes damage)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Polishing (restores shine)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Stain removal treatments</span>
                </li>
              </ul>
              <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                <p className="text-sm font-bold text-amber-900">Example: 500 sq ft = $2,500-$5,000+</p>
              </div>
            </div>
          </div>

          {/* Pricing Factors */}
          <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Pricing Depends On:</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <Target className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-1">Stone Type</p>
                <p className="text-sm text-gray-700">Marble vs. granite vs. travertine</p>
              </div>
              <div className="text-center">
                <AlertTriangle className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-1">Condition</p>
                <p className="text-sm text-gray-700">Damage level & staining</p>
              </div>
              <div className="text-center">
                <Package className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-1">Square Footage</p>
                <p className="text-sm text-gray-700">Larger jobs = lower per sq ft</p>
              </div>
              <div className="text-center">
                <MapPin className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="font-bold text-gray-900 mb-1">Location</p>
                <p className="text-sm text-gray-700">Travel within Houston metro</p>
              </div>
            </div>
          </div>

          {/* ROI Comparison */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Compare: Restoration vs. Replacement</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
                <p className="font-bold text-lg mb-4">Professional Restoration:</p>
                <p className="text-3xl font-bold mb-2">$2,500-$5,000</p>
                <p className="text-sm mb-4">500 sq ft marble restoration</p>
                <ul className="space-y-2 text-sm">
                  <li>✓ Keeps existing stone</li>
                  <li>✓ 2-3 days total</li>
                  <li>✓ Looks brand new</li>
                  <li>✓ Minimal disruption</li>
                </ul>
              </div>
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur">
                <p className="font-bold text-lg mb-4">Stone Replacement:</p>
                <p className="text-3xl font-bold mb-2">$15,000-$25,000</p>
                <p className="text-sm mb-4">500 sq ft marble replacement</p>
                <ul className="space-y-2 text-sm">
                  <li>⚠ Demolition required</li>
                  <li>⚠ 1-2 weeks project</li>
                  <li>⚠ Massive mess</li>
                  <li>⚠ Major disruption</li>
                </ul>
              </div>
            </div>
            <p className="text-center mt-6 text-xl font-bold">Restoration saves 70-90% vs. replacement!</p>
          </div>
        </div>
      </section>

      {/* 9. CARE & MAINTENANCE SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4 border border-green-300">
              <Heart className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">Long-Term Care</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              How to Maintain Your Beautiful Stone
            </h2>
            <p className="text-xl text-gray-700 font-semibold max-w-3xl mx-auto">
              Simple daily care keeps your stone looking new for decades. Here's what to do (and what NOT to do).
            </p>
          </div>

          {/* Do's and Don'ts */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* DO */}
            <div className="bg-white rounded-xl p-8 border-2 border-green-300 shadow-lg">
              <h3 className="text-2xl font-bold text-green-700 mb-6 flex items-center gap-3">
                <CheckCircle className="w-8 h-8" />
                DO These Things
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Use pH-neutral cleaners ONLY</p>
                    <p className="text-sm text-gray-700">pH 7-10 stone-safe products. Ask us for recommendations.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Wipe spills immediately</p>
                    <p className="text-sm text-gray-700">Even with sealer, quick cleanup prevents staining.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Use coasters and trivets</p>
                    <p className="text-sm text-gray-700">Protect from acidic drinks and hot pots.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Use doormats and rugs</p>
                    <p className="text-sm text-gray-700">Trap dirt before it acts as sandpaper on stone.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Dust mop or vacuum regularly</p>
                    <p className="text-sm text-gray-700">Remove grit that causes micro-scratches.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <div>
                    <p className="font-bold text-gray-900">Professional cleaning every 1-3 years</p>
                    <p className="text-sm text-gray-700">Deep clean and reseal to maintain protection.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* DON'T */}
            <div className="bg-white rounded-xl p-8 border-2 border-red-300 shadow-lg">
              <h3 className="text-2xl font-bold text-red-700 mb-6 flex items-center gap-3">
                <AlertTriangle className="w-8 h-8" />
                DON'T Do These Things
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Never use acidic cleaners</p>
                    <p className="text-sm text-gray-700">Vinegar, lemon, most bathroom cleaners = permanent damage.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Don't use abrasive scrubbers</p>
                    <p className="text-sm text-gray-700">Soft cloths or mops only. No scouring pads.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Don't let spills sit</p>
                    <p className="text-sm text-gray-700">Coffee, wine, juice - wipe ASAP even on sealed stone.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Don't use "all-purpose" cleaners</p>
                    <p className="text-sm text-gray-700">Many have pH that damages stone. Stone-specific only.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Don't drag furniture</p>
                    <p className="text-sm text-gray-700">Lift or use felt pads to prevent scratches.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">✗</span>
                  <div>
                    <p className="font-bold text-gray-900">Don't skip professional maintenance</p>
                    <p className="text-sm text-gray-700">DIY can't replace deep cleaning and re-sealing.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Maintenance Schedule */}
          <div className="bg-white rounded-xl p-8 border-2 border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Recommended Maintenance Schedule</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">Daily/Weekly</p>
                <p className="text-sm text-gray-700">Dust mop or vacuum, wipe spills immediately, damp mop with pH-neutral cleaner</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">Every 1-3 Years</p>
                <p className="text-sm text-gray-700">Professional deep cleaning and re-sealing service</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <p className="font-bold text-gray-900 mb-2">Every 5-10 Years</p>
                <p className="text-sm text-gray-700">Professional restoration (honing/polishing) if needed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Natural Stone FAQs
            </h2>
            <p className="text-xl text-gray-700">Answers to common questions about stone care and restoration</p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-6">
            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                How do I know if my stone needs cleaning, sealing, or full restoration?
              </summary>
              <p className="mt-4 text-gray-700">
                Look for: Dull spots or lost shine = restoration needed. Dark/dirty appearance but still shiny = cleaning needed. Water absorbs instead of beading = needs sealing. We provide FREE assessments to give you an honest recommendation.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Can etching and dull spots really be fixed?
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! Etching is surface damage from acid. Professional honing removes the damaged layer, and polishing restores the shine. We can make etched marble look brand new. DIY products can't fix this - it requires mechanical abrasion with diamond pads.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Is it safe to use vinegar or lemon juice to clean natural stone?
              </summary>
              <p className="mt-4 text-gray-700">
                <strong className="text-red-600">NO!</strong> Vinegar, lemon juice, and other acidic cleaners will etch limestone-based stones (marble, travertine, limestone) in seconds. The damage is permanent without professional restoration. Only use pH-neutral cleaners (pH 7-10) specifically designed for stone.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                How long does the DFC Seal last?
              </summary>
              <p className="mt-4 text-gray-700">
                Our professional DFC Seal lasts 3-5+ years with proper maintenance, far longer than store-bought sealers (3-6 months). The sealer doesn't "wear off" - it gradually breaks down from cleaning and traffic. We recommend re-sealing every 1-3 years depending on use.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                What's the difference between honing and polishing?
              </summary>
              <p className="mt-4 text-gray-700">
                Honing uses coarse diamond abrasives to remove damage and create a smooth, matte surface. Polishing uses fine abrasives and compounds to create shine and gloss. Both are mechanical processes requiring professional equipment - you can't achieve these results with chemicals or topical products.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Can all stains be removed from natural stone?
              </summary>
              <p className="mt-4 text-gray-700">
                Most stains can be removed with professional poultice treatments, but success depends on: stain type, how long it's been there, stone porosity, and whether the stone was sealed. Fresh stains are easiest. Old, deep stains may require multiple treatments. Some biological stains may leave slight shadows even after removal.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                How long does stone restoration take?
              </summary>
              <p className="mt-4 text-gray-700">
                Typically 1-3 days for most residential projects. Timeline depends on square footage, stone condition, and specific services needed. The stone is walkable within hours of completion. We work efficiently to minimize disruption to your home or business.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer">
                Do you service both residential and commercial properties?
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! We service homes, offices, hotels, restaurants, lobbies, retail stores, and any commercial space with natural stone. We've restored everything from luxury home entryways to hotel lobbies with thousands of square feet of marble.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 11. TESTIMONIALS SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4 border border-blue-300">
              <Star className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Client Success Stories</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Real Results from Houston Stone Owners
            </h2>
            <p className="text-xl text-gray-700 font-semibold">
              High-end stone deserves expert care - here's what our clients say
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Our Carrara marble entryway looked TERRIBLE - dull spots everywhere from years of wrong cleaners. Dirt Free completely restored it. Now it looks better than when we built the house. The honing and polishing process was amazing to watch. Worth every penny!"
              </p>
              <p className="font-bold text-gray-900">- Jennifer M.</p>
              <p className="text-sm text-gray-600">Sugar Land • Marble Restoration</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "We have travertine throughout our home - about 3,000 sq ft. The holes were full of dirt and grime we couldn't get out. Their Super Water extraction pulled everything out, then they sealed it properly. First time in years it actually looks clean. Highly recommend!"
              </p>
              <p className="font-bold text-gray-900">- David & Sarah P.</p>
              <p className="text-sm text-gray-600">Katy • Travertine Cleaning</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-200">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "Our building lobby has Calacatta marble that was looking very dull and tired. Dirt Free's restoration brought back the mirror shine we remembered from 15 years ago. Tenants have been complimenting us all week. Professional service, professional results."
              </p>
              <p className="font-bold text-gray-900">- Robert T.</p>
              <p className="text-sm text-gray-600">Houston • Commercial Marble</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. SERVICE AREAS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Natural Stone Care Across Houston Metro
            </h2>
            <p className="text-xl text-gray-700">Professional stone restoration serving Greater Houston since 1990</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {['Houston', 'Katy', 'Sugar Land', 'Cypress', 'The Woodlands', 'Pearland', 'Spring', 'Tomball'].map(city => (
              <div key={city} className="bg-gray-50 rounded-lg p-4 text-center border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-colors">
                <MapPin className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="font-bold text-gray-900">{city}</p>
              </div>
            ))}
          </div>

          <div className="bg-blue-600 text-white rounded-xl p-8 text-center">
            <Truck className="w-16 h-16 mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-bold mb-4">We Come to You</h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              All stone restoration is performed on-site at your home or business. We bring professional equipment and complete the work with minimal disruption.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 13. WHY CHOOSE US SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Houston Trusts Dirt Free for Natural Stone
            </h2>
            <p className="text-xl text-gray-300">
              Not all stone cleaning companies are created equal. Here's what sets us apart.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">35+ Years Stone Expertise</h3>
              <p className="text-gray-300">
                We've been restoring natural stone since 1990. We understand stone chemistry, proper pH solutions, and the science of restoration. This isn't carpet cleaning - it's specialized expertise.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Patented 6-Step Process</h3>
              <p className="text-gray-300">
                Our restoration methodology has been refined over thousands of jobs. We don't cut corners or skip steps. Your stone gets the complete treatment it deserves.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplet className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Chemical-Free Super Water</h3>
              <p className="text-gray-300">
                Our revolutionary cleaning technology is 100% safe for all stone types while being MORE effective than harsh chemicals. No risk of etching or damage.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Professional-Grade Equipment</h3>
              <p className="text-gray-300">
                We use commercial diamond abrasive systems, professional polishing equipment, and our proprietary DFC Seal. Results you can't achieve with consumer products.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Honest Assessments</h3>
              <p className="text-gray-300">
                We'll never upsell you on restoration if cleaning is sufficient. We provide honest recommendations based on your stone's actual condition and your budget.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Investment Protection</h3>
              <p className="text-gray-300">
                Your stone floors cost $8,000-$50,000+. We treat them with the care and expertise they deserve. Proper restoration adds decades to their lifespan.
              </p>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-8 backdrop-blur text-center">
            <p className="text-2xl font-bold mb-4">Your Stone is an Investment - Protect It</p>
            <p className="text-lg text-gray-300 mb-6">
              Don't trust your expensive natural stone to general cleaners. Work with Houston's stone specialists.
            </p>
          </div>
        </div>
      </section>

      {/* 14. FINAL CTA SECTION */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-20 h-20 mx-auto mb-6 text-amber-200" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Restore Your Stone to Like-New Condition?
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-amber-100">
            Free assessment • Expert restoration • Guaranteed results
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 font-bold px-10 py-5 rounded-lg text-xl hover:bg-amber-50 transition-colors shadow-2xl"
            >
              <Camera className="w-6 h-6" />
              Get Free Stone Assessment
            </Link>
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-10 py-5 rounded-lg text-xl transition-colors shadow-2xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-300" />
              <p className="font-bold mb-1">Free Assessment</p>
              <p className="text-sm text-amber-100">No obligation quote</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-300" />
              <p className="font-bold mb-1">35+ Years Experience</p>
              <p className="text-sm text-amber-100">Stone specialists since 1990</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-4">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-300" />
              <p className="font-bold mb-1">Satisfaction Guaranteed</p>
              <p className="text-sm text-amber-100">Results you'll love</p>
            </div>
          </div>

          <p className="mt-12 text-lg text-amber-100 italic">
            "Don't let damaged stone ruin your beautiful investment. Let us bring it back to life."
          </p>
          <p className="mt-4 text-sm text-amber-200">
            Serving Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring, Tomball & Surrounding Areas
          </p>
        </div>
      </section>
    </div>
  )
}
