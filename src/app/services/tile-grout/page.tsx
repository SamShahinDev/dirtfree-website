export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import {
  Droplet,
  CheckCircle,
  Shield,
  Clock,
  Award,
  Star,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  Zap,
  Users,
  Truck,
  Sparkles,
  Thermometer,
  Home,
  ShowerHead,
  Building2,
  Sofa,
  CloudRain
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tile & Grout Cleaning Houston | TRUCK POWERED Steam Cleaning | Dirt Free',
  description: 'Professional tile & grout cleaning in Houston using industrial TRUCK POWERED equipment. $99 for first 200 sq ft. Free sample area demo. Chemical-free. Since 1990.',
  keywords: 'tile and grout cleaning Houston, tile cleaning Katy, grout cleaning Houston, steam cleaning tile, Cypress tile cleaning, professional tile cleaning, grout restoration Houston',
  openGraph: {
    title: 'Tile & Grout Cleaning Houston - Dirt Free Carpet',
    description: 'TRUCK POWERED deep cleaning. $99 for first 200 sq ft. Free sample area demo. Restore grout to original color.',
    type: 'website',
  },
}

export default function TileGroutCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Tile and Grout Cleaning",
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
              "areaServed": ["Houston", "Katy", "Cypress", "Tomball", "Spring", "Conroe", "Sugar Land", "Pearland"],
              "foundingDate": "1990",
              "priceRange": "$$"
            },
            "offers": {
              "@type": "Offer",
              "price": "99",
              "priceCurrency": "USD",
              "description": "First 200 Sq Ft for $99 - Regular Value $200"
            }
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Award className="w-4 h-4" />
                  Since 1990
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Truck className="w-4 h-4" />
                  TRUCK POWERED
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Star className="w-4 h-4" />
                  TV Featured
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Professional Tile & Grout Cleaning in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                <span className="font-bold">TRUCK POWERED</span> Deep Steam Cleaning Restores Your Floors to Original Shine
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Deep Penetration Into Grout Lines</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Removes Years of Built-Up Dirt & Grime</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Chemical-Free "Super Water" Technology</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Restores Tile to Shining Condition</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get $99 Special - First 200 Sq Ft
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
                ✨ Free Sample Area Demonstration
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/60">
                  <Droplet className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm">Hero Image: Before/after tile transformation or truck equipment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIAL OFFER BANNER */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <span className="text-2xl font-bold">SPECIAL OFFER</span>
              <Sparkles className="w-6 h-6" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              FIRST 200 SQ FT FOR $99
            </h2>

            <p className="text-xl mb-4">
              Regular Value $200 • FREE Sample Area First
            </p>

            <p className="text-lg mb-6">
              Perfect for kitchens, bathrooms, and entryways<br />
              <span className="font-bold">Often bundled with carpet cleaning for additional savings!</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-orange-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Book Now
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>

            <p className="text-sm text-orange-100">
              *Additional square footage priced per sq ft. Free demonstration before you commit.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
            Why Does Grout Turn Dark and Dingy?
          </h2>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-xl leading-relaxed mb-6">
              Your tile floors looked beautiful when they were installed. Bright, clean grout lines. Shining ceramic or porcelain surfaces. <strong>But over time, something happened.</strong>
            </p>

            <p className="text-xl leading-relaxed mb-6">
              <strong>The reality:</strong> Tile floors collect an enormous amount of dirt, grime, and mildew - especially in grout lines. Regular mopping only pushes dirt deeper into the porous grout, making it darker and dirtier over time.
            </p>

            <div className="bg-red-50 border-l-4 border-red-400 p-6 my-8">
              <h3 className="text-xl font-bold mb-4 text-gray-900">Common problems with tile and grout:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Grout lines that have turned dark gray or black</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Dingy, discolored tile surfaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Mildew and mold growth in damp areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Sticky residue from cleaning products</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>Dirt that won't come out no matter how hard you scrub</span>
                </li>
              </ul>
            </div>

            <p className="text-xl leading-relaxed mb-6">
              <strong>The truth?</strong> Household mops and standard cleaning products can't provide the deep cleaning power needed to extract embedded dirt from grout lines. You need industrial-strength equipment.
            </p>

            <p className="text-2xl font-bold text-blue-600 text-center mt-8">
              And that's exactly what we have.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THE DIRT FREE SOLUTION SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            The Deepest Tile & Grout Cleaning in the Industry
          </h2>

          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-blue-600 text-center">
              <span className="font-bold">TRUCK POWERED</span> Steam Cleaning System
            </h3>

            <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto text-center">
              While other companies show up with small portable units, Dirt Free Carpet brings industrial-strength cleaning power directly to your home. Our truck-mounted diesel engine system provides the deep penetration needed to restore your tile and grout to original condition.
            </p>

            <h4 className="text-2xl font-bold mb-8 text-center text-gray-900">Our Proven Process:</h4>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h5 className="text-xl font-bold mb-2 text-gray-900">High-Temperature Steam Cleaning</h5>
                    <p className="text-gray-700">
                      Our <strong>TRUCK POWERED</strong> equipment generates steam at <strong>220+ degrees</strong>, penetrating deep into grout lines to break down years of accumulated dirt, grime, and mildew.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h5 className="text-xl font-bold mb-2 text-gray-900">Proprietary "Super Water" Technology</h5>
                    <p className="text-gray-700">
                      The same revolutionary chemical-free system we use for carpet cleaning works brilliantly on tile and grout. Our altered molecular restructured water provides powerful cleaning without harsh chemicals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h5 className="text-xl font-bold mb-2 text-gray-900">Industrial-Strength Extraction</h5>
                    <p className="text-gray-700">
                      Our diesel-powered truck engine provides vacuum suction that portable units simply cannot match. This extracts all loosened dirt, grime, and dirty water - not just pushing it around.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                    4
                  </div>
                  <div>
                    <h5 className="text-xl font-bold mb-2 text-gray-900">Complete Steam Rinsing</h5>
                    <p className="text-gray-700">
                      We thoroughly rinse your tile and grout with high-temperature steam to remove all cleaning residue, ensuring your floors stay cleaner longer.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-3xl mx-auto">
              <p className="text-xl font-bold text-green-900 mb-2 text-center">The Result:</p>
              <p className="text-lg text-gray-700 text-center">
                Tile restored to its original shine. Grout lines brought back to their original color. Mildew and mold eliminated. All without harsh chemicals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY & EQUIPMENT SECTION */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Why TRUCK POWERED Makes All the Difference
          </h2>

          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            The Power Problem with Portable Units
          </p>

          <div className="prose prose-lg prose-invert max-w-4xl mx-auto mb-12">
            <p className="text-lg">
              Most tile and grout cleaning companies use small portable machines that plug into your electrical outlet. These units simply don't have the power to truly deep clean grout lines or generate the high-temperature steam needed for effective sanitization.
            </p>
          </div>

          <h3 className="text-2xl font-bold mb-8 text-center">Our TRUCK POWERED Advantage:</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Truck className="w-6 h-6 text-blue-400" />
                Massive Power Differential
              </h4>
              <div className="space-y-2">
                <p><span className="text-green-400 font-bold">Dirt Free:</span> Diesel engine powerhouse mounted on truck</p>
                <p><span className="text-red-400">Competitors:</span> Small portable unit with limited electrical draw</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Thermometer className="w-6 h-6 text-blue-400" />
                Superior Steam Temperature
              </h4>
              <div className="space-y-2">
                <p><span className="text-green-400 font-bold">Dirt Free:</span> 220+ degrees for true sanitization</p>
                <p><span className="text-red-400">Competitors:</span> Lower temperatures with less cleaning power</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Droplet className="w-6 h-6 text-blue-400" />
                Water Capacity
              </h4>
              <div className="space-y-2">
                <p><span className="text-green-400 font-bold">Dirt Free:</span> 350-gallon filtered water tank</p>
                <p><span className="text-red-400">Competitors:</span> 5-10 gallon portable tanks (frequent refills)</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="w-6 h-6 text-blue-400" />
                Suction Strength
              </h4>
              <div className="space-y-2">
                <p><span className="text-green-400 font-bold">Dirt Free:</span> Industrial diesel-powered extraction</p>
                <p><span className="text-red-400">Competitors:</span> Limited electrical vacuum power</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 rounded-2xl p-8 mb-12 max-w-3xl mx-auto">
            <h4 className="text-2xl font-bold mb-4 text-center">The "Huge Truck" Difference:</h4>
            <p className="text-lg text-center">
              Our investment in truck-mounted equipment isn't about showing off - it's about delivering results. The industrial-strength cleaning power we bring to your home simply cannot be replicated by portable units sold at equipment stores.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-white font-bold">Feature</th>
                    <th className="px-6 py-4 text-left text-white font-bold">Dirt Free (TRUCK POWERED)</th>
                    <th className="px-6 py-4 text-left text-white font-bold">Typical Portable Unit</th>
                  </tr>
                </thead>
                <tbody className="text-gray-900">
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Power Source</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Diesel Engine on Truck</span></td>
                    <td className="px-6 py-4 text-red-600">Electrical Outlet (Limited)</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Steam Temperature</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">220+ Degrees</span></td>
                    <td className="px-6 py-4 text-red-600">160-180 Degrees</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Water Capacity</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">350 Gallons</span></td>
                    <td className="px-6 py-4 text-red-600">5-10 Gallons</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Suction Power</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Industrial Diesel</span></td>
                    <td className="px-6 py-4 text-red-600">Limited Electric Vacuum</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Grout Penetration</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Deep to Substrate</span></td>
                    <td className="px-6 py-4 text-red-600">Surface Level Only</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Equipment Cost</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">$80,000+ Custom</span></td>
                    <td className="px-6 py-4 text-red-600">$3,000-$8,000 Store Bought</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TYPES OF TILE WE CLEAN SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            We Clean All Types of Tile
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Our powerful TRUCK POWERED system safely cleans all tile materials
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Ceramic Tile</h3>
              <p className="text-gray-700 mb-4">
                The most common residential tile. We safely clean and restore ceramic tile without damage to the glazed surface.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Kitchen floors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Bathroom floors & walls</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Entryways</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Porcelain Tile</h3>
              <p className="text-gray-700 mb-4">
                Denser and less porous than ceramic. Our high-temperature steam cuts through embedded dirt in textured porcelain.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Indoor & outdoor</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Textured surfaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>High-traffic areas</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-3 text-gray-900">Natural Stone</h3>
              <p className="text-gray-700 mb-4">
                Marble, travertine, slate, and granite require special care. We adjust our process to safely clean delicate stone.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Marble & travertine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Slate & granite</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>pH-balanced cleaning</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-3xl mx-auto">
            <p className="text-center text-gray-900">
              <strong>Not sure what type of tile you have?</strong> No problem! We'll identify your tile type during our free demonstration and adjust our cleaning process accordingly.
            </p>
          </div>
        </div>
      </section>

      {/* 7. GROUT RESTORATION PROCESS (8-STEP) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Our Complete 8-Step Grout Restoration Process
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Every tile and grout cleaning includes this comprehensive process
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Free Sample Area Demonstration</h3>
                <p className="text-gray-700">
                  We clean a small test area first so you can see the dramatic difference before committing to the full service. No obligation.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Pre-Inspection & Furniture Moving</h3>
                <p className="text-gray-700">
                  We inspect all tile and grout, identify problem areas, and carefully move necessary furniture to access all floor surfaces.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Pre-Vacuum & Debris Removal</h3>
                <p className="text-gray-700">
                  We remove all loose dirt, dust, and debris from tile surfaces and grout lines before deep cleaning begins.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Grout Line Agitation</h3>
                <p className="text-gray-700">
                  Using specialized brushes, we agitate grout lines to loosen embedded dirt and prepare for high-pressure extraction.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                5
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">High-Temperature Steam Cleaning</h3>
                <p className="text-gray-700">
                  Our TRUCK POWERED system delivers 220+ degree steam deep into grout lines, sanitizing and breaking down years of accumulated grime.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                6
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Industrial-Strength Extraction</h3>
                <p className="text-gray-700">
                  Our diesel-powered extraction system pulls all loosened dirt, grime, and dirty water from deep within the grout pores.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                7
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Complete Steam Rinsing</h3>
                <p className="text-gray-700">
                  We thoroughly rinse all surfaces with high-temperature steam to remove any residue, ensuring your floors stay cleaner longer.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                8
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Post-Cleaning Inspection</h3>
                <p className="text-gray-700">
                  We walk through the cleaned areas with you to ensure complete satisfaction. Touch-ups are performed if needed at no extra charge.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-green-50 border border-green-200 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-4 text-gray-900">Optional: Grout Sealing Available</h3>
            <p className="text-lg text-gray-700 text-center">
              After cleaning, we can apply a professional-grade grout sealer to protect against future staining and make maintenance easier. Ask about sealing options during your appointment.
            </p>
          </div>
        </div>
      </section>

      {/* 8. BENEFITS SECTION (4 CATEGORIES) */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Benefits of Professional Tile & Grout Cleaning
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Health Benefits */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Health Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Eliminates mold & mildew</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Removes allergens & bacteria</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Sanitizes with high heat</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Chemical-free process</span>
                </li>
              </ul>
            </div>

            {/* Appearance Benefits */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Appearance Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Restores original grout color</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Removes stubborn stains</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Brings back tile shine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Makes rooms look refreshed</span>
                </li>
              </ul>
            </div>

            {/* Long-Term Benefits */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Long-Term Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Extends tile lifespan</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Prevents grout deterioration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Protects your investment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Increases home value</span>
                </li>
              </ul>
            </div>

            {/* Convenience Benefits */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Convenience Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Easier maintenance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Faster drying time</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>No equipment to rent</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Professional results</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COMMON APPLICATIONS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Where We Clean Tile & Grout
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional cleaning for every tiled surface in your home
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Home className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Kitchen Areas</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Kitchen floors</li>
                <li>• Behind appliances</li>
                <li>• Backsplashes</li>
                <li>• Pantry floors</li>
              </ul>
              <p className="mt-4 text-sm text-gray-600 italic">
                Removes food residue, grease, and years of buildup
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <ShowerHead className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Bathroom Areas</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Bathroom floors</li>
                <li>• Shower stalls & walls</li>
                <li>• Tub surrounds</li>
                <li>• Toilet areas</li>
              </ul>
              <p className="mt-4 text-sm text-gray-600 italic">
                Eliminates mold, mildew, and soap scum buildup
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-slate-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Other Areas</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Entryways & foyers</li>
                <li>• Laundry rooms</li>
                <li>• Mudrooms</li>
                <li>• Sunrooms & patios</li>
              </ul>
              <p className="mt-4 text-sm text-gray-600 italic">
                High-traffic areas that show dirt quickly
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 mb-6">
              <strong>Commercial tile cleaning also available!</strong> We clean tile floors in offices, restaurants, retail stores, and medical facilities.
            </p>
            <Link
              href="/services/commercial"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
            >
              Learn about commercial services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. SPECIAL FEATURES SECTION (6 FEATURES) */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            What Makes Our Service Special
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Sparkles className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">Free Sample Area Demo</h3>
              <p className="text-gray-700">
                We always clean a test area first so you can see the dramatic difference before committing. This demonstration is completely free with no obligation.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Truck className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">TRUCK POWERED Equipment</h3>
              <p className="text-gray-700">
                Our $80,000+ truck-mounted system provides cleaning power that portable units simply cannot match. This isn't marketing - it's physics.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Droplet className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">Chemical-Free Super Water</h3>
              <p className="text-gray-700">
                Our proprietary water treatment technology delivers powerful cleaning without harsh chemicals. Safe for kids, pets, and the environment.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Award className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">35+ Years Experience</h3>
              <p className="text-gray-700">
                Since 1990, we've been perfecting our tile and grout cleaning process. We've seen it all and know how to handle any challenge.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">Family-Owned Business</h3>
              <p className="text-gray-700">
                We treat every home like our own. Your satisfaction isn't just a goal - it's our reputation in the Houston community.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-blue-600">
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3 text-gray-900">100% Satisfaction Guarantee</h3>
              <p className="text-gray-700">
                If you're not completely satisfied with our cleaning, we'll return and re-clean at no additional charge. Your satisfaction is guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. PRICING & PACKAGES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Transparent Pricing
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            No hidden fees. No surprises. Just honest pricing for superior results.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Intro Special */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-8 shadow-lg relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-white text-orange-600 px-3 py-1 rounded-full text-sm font-bold">
                BEST VALUE
              </div>
              <h3 className="text-2xl font-bold mb-2">Introductory Special</h3>
              <div className="text-5xl font-bold mb-4">$99</div>
              <p className="text-xl mb-6">First 200 Sq Ft</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>FREE sample area first</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Complete 8-step process</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>TRUCK POWERED cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Perfect for kitchens or bathrooms</span>
                </li>
              </ul>
              <Link
                href="/quote"
                className="block w-full text-center bg-white hover:bg-gray-100 text-orange-600 font-bold px-6 py-4 rounded-lg transition-colors"
              >
                Book This Special
              </Link>
              <p className="text-sm mt-4 text-orange-100 text-center">
                Regular value $200
              </p>
            </div>

            {/* Standard Pricing */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Standard Pricing</h3>
              <div className="text-4xl font-bold mb-4 text-gray-900">
                $1<span className="text-2xl">/sq ft</span>
              </div>
              <p className="text-lg mb-6 text-gray-700">Additional Square Footage</p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>After intro 200 sq ft</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Same premium process</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Volume discounts available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Measured on-site</span>
                </li>
              </ul>
              <a
                href="tel:7137302782"
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 rounded-lg transition-colors"
              >
                Call for Quote
              </a>
            </div>

            {/* Bundle Package */}
            <div className="bg-white border-2 border-blue-600 rounded-2xl p-8 shadow-sm">
              <div className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold mb-4">
                SAVE MORE
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Bundle & Save</h3>
              <div className="text-4xl font-bold mb-4 text-gray-900">
                Save 15%
              </div>
              <p className="text-lg mb-6 text-gray-700">Combine Services</p>
              <ul className="space-y-3 mb-8 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Tile + Carpet Cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Tile + Upholstery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Multi-room discounts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
                  <span>Same-day service saves time</span>
                </li>
              </ul>
              <Link
                href="/quote"
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 rounded-lg transition-colors"
              >
                Get Bundle Quote
              </Link>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-4xl mx-auto">
            <h4 className="font-bold text-lg mb-2 text-gray-900">Optional Add-Ons:</h4>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <strong>Grout Sealing:</strong> Protect grout from future staining (pricing based on square footage)
              </div>
              <div>
                <strong>Color Grout Seal:</strong> Change grout color while sealing (pricing based on square footage)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. BEFORE & AFTER GALLERY SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            See the Dramatic Transformation
          </h2>
          <p className="text-xl text-center text-blue-100 mb-12 max-w-3xl mx-auto">
            Real results from real Houston homes
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Before/After Card 1 - Kitchen */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative">
                <div className="text-center text-white/60">
                  <Sparkles className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm">Kitchen Tile Before/After Slider</p>
                </div>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  BEFORE
                </div>
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  AFTER
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Kitchen Floor Restoration</h3>
                <p className="text-blue-100">
                  15-year-old ceramic tile with heavily soiled grout lines. TRUCK POWERED cleaning restored grout to original white color.
                </p>
              </div>
            </div>

            {/* Before/After Card 2 - Bathroom */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative">
                <div className="text-center text-white/60">
                  <ShowerHead className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm">Bathroom Tile Before/After Slider</p>
                </div>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  BEFORE
                </div>
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  AFTER
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Shower Mildew Removal</h3>
                <p className="text-blue-100">
                  Black mold and mildew eliminated with high-temperature steam. No harsh chemicals needed for this dramatic transformation.
                </p>
              </div>
            </div>

            {/* Before/After Card 3 - Entryway */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative">
                <div className="text-center text-white/60">
                  <Home className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm">Entryway Tile Before/After Slider</p>
                </div>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  BEFORE
                </div>
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  AFTER
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">High-Traffic Entryway</h3>
                <p className="text-blue-100">
                  Years of foot traffic removed from porcelain tile and grout. Notice how the grout returns to its original tan color.
                </p>
              </div>
            </div>

            {/* Before/After Card 4 - Commercial */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative">
                <div className="text-center text-white/60">
                  <Building2 className="w-16 h-16 mx-auto mb-2" />
                  <p className="text-sm">Commercial Space Before/After Slider</p>
                </div>
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  BEFORE
                </div>
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  AFTER
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Restaurant Kitchen</h3>
                <p className="text-blue-100">
                  Heavy grease and food residue removed from commercial kitchen tile. Our TRUCK POWERED system handles the toughest jobs.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg mb-6">
              <strong>Want to see it in person?</strong> We'll clean a free sample area in your home so you can see the results before committing!
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Schedule Free Demo
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. TRUST & CREDIBILITY SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Trusted by Houston Homeowners Since 1990
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">35+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Years in Business</div>
              <p className="text-gray-600">
                Family-owned and operated since 1990, serving the Greater Houston area
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Satisfied Customers</div>
              <p className="text-gray-600">
                Thousands of Houston homeowners trust us with their tile and grout cleaning
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">5★</div>
              <div className="text-lg font-semibold text-gray-900 mb-2">Customer Rating</div>
              <p className="text-gray-600">
                Consistently rated 5 stars for quality, professionalism, and results
              </p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-600">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I couldn't believe the difference! My kitchen tile looked new again. The grout went from dark gray back to white. Worth every penny!"
              </p>
              <p className="font-semibold text-gray-900">— Sarah M., Katy</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-600">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The free sample area sold me instantly. I was shocked at how dirty my 'clean' grout actually was. Professional service from start to finish."
              </p>
              <p className="font-semibold text-gray-900">— Michael R., Sugar Land</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-600">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Finally got rid of the mildew in our shower grout. We tried everything - this was the only thing that worked. Chemical-free was important to us."
              </p>
              <p className="font-semibold text-gray-900">— Jennifer L., Cypress</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border-l-4 border-blue-600">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The truck-mounted equipment really does make a difference. I had another company use a portable machine last year and it didn't compare."
              </p>
              <p className="font-semibold text-gray-900">— David T., The Woodlands</p>
            </div>
          </div>

          {/* TV Features */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
            <Star className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">As Featured On Houston TV</h3>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Our revolutionary "Super Water" technology and commitment to chemical-free cleaning has been featured on Houston television programs, showcasing our innovative approach to tile and grout restoration.
            </p>
          </div>
        </div>
      </section>

      {/* 14. FAQ SECTION (13 QUESTIONS) */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Everything you need to know about our tile & grout cleaning service
          </p>

          <div className="space-y-4">
            {/* FAQ 1 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                How does the free sample area demonstration work?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                We'll clean a small test area (typically 2-3 square feet) of your tile and grout first, completely free with no obligation. You'll see the dramatic before-and-after difference in person. If you're not impressed, we pack up and leave - no pressure, no charge. Most homeowners are shocked at the transformation and immediately want their entire floor cleaned!
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Can you really restore grout to its original color?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                In most cases, yes! Our TRUCK POWERED equipment generates 220+ degree steam that penetrates deep into grout pores, extracting years of embedded dirt and grime. Dark gray or black grout lines often return to their original white, tan, or gray color. The free sample area will show you exactly what results to expect for your specific grout.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                What is "Super Water" and how does it work?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Our "Super Water" is regular water that has been altered at the molecular level through a proprietary restructuring process. This changes the water's surface tension and pH balance, giving it powerful cleaning properties without any chemicals. It's been featured on Houston television and provides cleaning power that rivals harsh chemicals - but it's completely safe for kids, pets, and the environment.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                How long does the tile and grout cleaning process take?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                A typical 200 square foot area (about one room) takes approximately 1-1.5 hours including setup, cleaning, and cleanup. Larger areas take proportionally longer. We'll provide an accurate time estimate when we measure your space. The floor is typically dry enough to walk on in 2-4 hours.
              </p>
            </details>

            {/* FAQ 5 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Is tile and grout cleaning safe for all types of tile?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Yes! We clean ceramic, porcelain, and natural stone tile (marble, travertine, slate, granite). For delicate natural stone, we adjust our process and use pH-balanced cleaning to ensure safety. We'll inspect your tile type during the free sample demonstration and customize our approach accordingly.
              </p>
            </details>

            {/* FAQ 6 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Why is truck-mounted equipment better than portable machines?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Portable machines are limited by electrical outlet power (usually 15 amps) and small water tanks. Our truck-mounted diesel engine generates significantly more power, produces hotter steam (220+ degrees vs 160-180 degrees), provides stronger vacuum extraction, and carries 350 gallons of filtered water. The difference in cleaning results is dramatic - which is why we always offer the free sample demonstration!
              </p>
            </details>

            {/* FAQ 7 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Can you remove mold and mildew from grout?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Absolutely! The high-temperature steam (220+ degrees) we use kills mold and mildew at the source, then our powerful extraction system removes it completely. This is especially effective in bathroom showers and tubs where mildew commonly grows in grout lines. The chemical-free process is safe yet highly effective at sanitization.
              </p>
            </details>

            {/* FAQ 8 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Should I seal my grout after cleaning?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                We highly recommend it, especially for kitchen and bathroom floors. Grout is porous and absorbs dirt, liquids, and stains. After our deep cleaning, applying a professional-grade sealer creates a protective barrier that makes future cleaning easier and helps your grout stay cleaner longer. We offer both clear sealer (maintains current color) and color seal (changes grout color while sealing).
              </p>
            </details>

            {/* FAQ 9 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                How often should tile and grout be professionally cleaned?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                For residential floors, we recommend professional cleaning every 12-18 months depending on traffic and use. High-traffic commercial areas may need cleaning every 6-12 months. Bathrooms with mold/mildew issues may benefit from annual cleaning. Regular professional cleaning extends the life of your tile and grout.
              </p>
            </details>

            {/* FAQ 10 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Can you clean shower walls and tub surrounds?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Yes! We clean all tile surfaces including shower walls, tub surrounds, bathroom floors, kitchen backsplashes, and more. The same TRUCK POWERED equipment works on vertical and horizontal surfaces. Bathrooms are one of our most popular services because the before-and-after transformation is so dramatic.
              </p>
            </details>

            {/* FAQ 11 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                What areas of Houston do you serve?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                We serve the Greater Houston area including Houston, Katy, Sugar Land, Cypress, The Woodlands, Spring, Conroe, Tomball, Pearland, and surrounding communities. We've been serving these areas since 1990 and have thousands of satisfied customers throughout the region.
              </p>
            </details>

            {/* FAQ 12 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                Can I combine tile cleaning with carpet cleaning?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Absolutely! Many customers bundle services for additional savings (typically 15% off when combining services). Since we're already bringing our truck-mounted equipment to your home, it's very efficient to clean both tile and carpet in the same visit. This saves you time and money.
              </p>
            </details>

            {/* FAQ 13 */}
            <details className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 group">
              <summary className="font-bold text-lg cursor-pointer list-none flex items-center justify-between text-gray-900">
                What if I'm not satisfied with the results?
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">
                We stand behind our work with a 100% satisfaction guarantee. If you're not completely satisfied with our cleaning, we'll return and re-clean the area at no additional charge. That's our commitment to you. However, the free sample area demonstration means you'll know exactly what to expect before we clean your entire floor, so surprises are extremely rare.
              </p>
            </details>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 mb-4">
              Still have questions? We're here to help!
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-lg"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 15. SERVICE AREA SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Serving the Greater Houston Area
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional tile & grout cleaning throughout Houston and surrounding communities
          </p>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Link href="/service-areas/houston" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Houston</h3>
              <p className="text-gray-600 text-sm">All neighborhoods including Heights, Montrose, Midtown, and Memorial</p>
            </Link>

            <Link href="/service-areas/katy" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Katy</h3>
              <p className="text-gray-600 text-sm">Cinco Ranch, Fulshear, and all Katy-area communities</p>
            </Link>

            <Link href="/service-areas/sugar-land" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Sugar Land</h3>
              <p className="text-gray-600 text-sm">Greatwood, Telfair, First Colony, and surrounding areas</p>
            </Link>

            <Link href="/service-areas/cypress" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Cypress</h3>
              <p className="text-gray-600 text-sm">Bridgeland, Towne Lake, and all Cypress communities</p>
            </Link>

            <Link href="/service-areas/the-woodlands" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">The Woodlands</h3>
              <p className="text-gray-600 text-sm">All villages and surrounding Montgomery County areas</p>
            </Link>

            <Link href="/service-areas/spring" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Spring</h3>
              <p className="text-gray-600 text-sm">Klein, Champions, and all Spring-area neighborhoods</p>
            </Link>

            <Link href="/service-areas/tomball" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Tomball</h3>
              <p className="text-gray-600 text-sm">Vintage Park, Rosehill, and Tomball communities</p>
            </Link>

            <Link href="/service-areas/pearland" className="group bg-slate-50 hover:bg-blue-50 rounded-xl p-6 transition-colors border border-gray-200 hover:border-blue-300">
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">Pearland</h3>
              <p className="text-gray-600 text-sm">Shadow Creek, Silverlake, and all Pearland areas</p>
            </Link>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <p className="text-lg text-gray-900">
              <strong>Don't see your city listed?</strong> We serve many other Houston-area communities.
              <a href="tel:7137302782" className="text-blue-600 hover:text-blue-700 font-semibold ml-1">
                Call (713) 730-2782
              </a> to confirm service availability in your area.
            </p>
          </div>
        </div>
      </section>

      {/* 16. RELATED SERVICES SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Complete Cleaning Solutions
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Bundle services for additional savings
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/services/carpet-cleaning" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <Home className="w-6 h-6 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">
                Carpet Cleaning
              </h3>
              <p className="text-gray-600 mb-4">
                TRUCK POWERED steam cleaning with chemical-free "Super Water"
              </p>
              <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/services/upholstery" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <Sofa className="w-6 h-6 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">
                Upholstery Cleaning
              </h3>
              <p className="text-gray-600 mb-4">
                Safe, effective cleaning for sofas, chairs, and fabric furniture
              </p>
              <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/services/water-damage" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <CloudRain className="w-6 h-6 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">
                Water Damage
              </h3>
              <p className="text-gray-600 mb-4">
                Emergency water extraction and drying services
              </p>
              <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link href="/services/commercial" className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center mb-4 transition-colors">
                <Building2 className="w-6 h-6 text-blue-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600">
                Commercial Cleaning
              </h3>
              <p className="text-gray-600 mb-4">
                Professional cleaning for offices, restaurants, and facilities
              </p>
              <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 17. WHY TRUCK POWERED MATTERS SECTION (Educational/Scientific) */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            The Science Behind TRUCK POWERED Cleaning
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12">
            Understanding why equipment matters for tile and grout restoration
          </p>

          <div className="prose prose-lg prose-invert max-w-none">
            <h3 className="text-2xl font-bold mb-4 text-white">The Grout Cleaning Challenge</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Grout is highly porous - like a sponge made of concrete. Over time, it absorbs dirt, oils, bacteria, and stains deep into its pores. Surface cleaning with a mop or household cleaner only addresses the top layer, which is why grout appears to get dirty again so quickly.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-white">Why Temperature Matters</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our truck-mounted system generates steam at <strong className="text-white">220+ degrees Fahrenheit</strong>. This high temperature:
            </p>
            <ul className="space-y-2 text-gray-300 mb-6">
              <li>• Breaks molecular bonds in oils and greases</li>
              <li>• Kills bacteria, mold, and mildew on contact</li>
              <li>• Penetrates deep into grout pores</li>
              <li>• Sanitizes without chemicals</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mb-6">
              Portable units typically max out at 160-180 degrees due to electrical limitations - not hot enough for true deep cleaning or effective sanitization.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-white">The Power of Extraction</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Loosening dirt is only half the battle - you must extract it. Our diesel-powered vacuum system provides <strong className="text-white">continuous high-suction extraction</strong> that pulls contaminated water and debris from deep within grout pores. Portable units can't match this extraction power because they're limited by standard electrical outlets.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-white">Water Volume and Filtration</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our truck carries <strong className="text-white">350 gallons of filtered water</strong>, allowing continuous cleaning without interruption. Portable units hold 5-10 gallons and require frequent refilling, which extends job time and may compromise cleaning quality. Our water filtration system also ensures we're not depositing minerals or contaminants into your grout.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-white">The "Super Water" Factor</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our molecular restructuring process alters water's surface tension and pH, giving it cleaning properties that approach chemical cleaners - without any chemicals. This technology has been featured on Houston TV and represents years of research and development. It's not available in portable units.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mt-8">
              <h3 className="text-2xl font-bold mb-4 text-white">The Bottom Line:</h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                Professional tile and grout cleaning isn't about adding soap and scrubbing harder. It's about applying the right combination of <strong className="text-white">temperature, pressure, chemical action, and extraction</strong> - which requires industrial-strength equipment. That's why we invested in truck-mounted systems instead of portable units, and why we offer a free demonstration to prove it works.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 18. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to See the Difference?
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Get a <strong>FREE Sample Area Demonstration</strong> - No Obligation
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-bold mb-2">1</div>
                <h3 className="text-lg font-semibold mb-2">Schedule FREE Demo</h3>
                <p className="text-blue-100">
                  We'll clean a small test area at no charge
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2</div>
                <h3 className="text-lg font-semibold mb-2">See the Results</h3>
                <p className="text-blue-100">
                  Watch your grout transform before your eyes
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">3</div>
                <h3 className="text-lg font-semibold mb-2">Decide to Proceed</h3>
                <p className="text-blue-100">
                  Only continue if you're impressed - no pressure
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-5 rounded-lg text-xl transition-colors shadow-lg"
            >
              Book Free Demo - $99 Special
              <ArrowRight className="w-6 h-6" />
            </Link>
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-5 rounded-lg text-xl transition-colors shadow-lg"
            >
              <Phone className="w-6 h-6" />
              (713) 730-2782
            </a>
          </div>

          <div className="space-y-3 text-blue-100">
            <p className="flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              <a href="mailto:dirtfreecarpet@ymail.com" className="hover:text-white">
                dirtfreecarpet@ymail.com
              </a>
            </p>
            <p className="flex items-center justify-center gap-2">
              <Clock className="w-5 h-5" />
              Monday - Saturday: 8 AM - 6 PM
            </p>
            <p className="flex items-center justify-center gap-2">
              <Shield className="w-5 h-5" />
              Serving Greater Houston Since 1990
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-lg mb-4">
              <strong>Why wait?</strong> That dingy grout won't clean itself!
            </p>
            <p className="text-blue-100">
              Join thousands of satisfied Houston homeowners who have discovered the TRUCK POWERED difference. Your tile and grout will thank you.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
