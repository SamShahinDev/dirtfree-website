export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import {
  Home,
  CheckCircle,
  Droplet,
  Shield,
  Clock,
  Award,
  Star,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ChevronDown,
  Zap,
  Users,
  Truck,
  Sparkles
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Professional Carpet Cleaning Houston | Chemical-Free Steam Cleaning | Dirt Free',
  description: 'Houston\'s premier chemical-free carpet cleaning using TRUCK POWERED equipment and proprietary Super Water technology. Safe for families & pets. $99 for 3 rooms. Since 1990.',
  keywords: 'carpet cleaning Houston, chemical-free carpet cleaning, steam cleaning Houston, Katy carpet cleaning, pet-safe carpet cleaning, truck mounted carpet cleaning',
  openGraph: {
    title: 'Professional Carpet Cleaning Houston - Dirt Free Carpet',
    description: 'TRUCK POWERED chemical-free cleaning. $99 for 3 rooms. Free test spot.',
    type: 'website',
  },
}

export default function CarpetCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Residential Carpet Cleaning",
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
              "description": "3 Rooms for $99 - Includes FREE Speed Dry System"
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
                  <Shield className="w-4 h-4" />
                  Chemical-Free Certified
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Star className="w-4 h-4" />
                  TV Featured
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Professional Residential Carpet Cleaning in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                <span className="font-bold">TRUCK POWERED</span> Chemical-Free Steam Cleaning Safe for Your Family & Pets
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Proprietary "Super Water" Technology</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">No Harsh Chemicals or Soap Residue</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Dries in Fraction of Normal Time</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Removes Residue Left by Other Cleaners</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get $99 Special - 3 Rooms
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
                ✨ Free Test Spot in Your Worst Area
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/60">
                  <Truck className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm">Hero Image: Truck-mounted equipment or clean carpet with family</p>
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
              <span className="text-2xl font-bold">LIMITED TIME OFFER</span>
              <Sparkles className="w-6 h-6" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              3 ROOMS FOR $99
            </h2>

            <p className="text-xl mb-6">
              Includes FREE Speed Dry System ($90 Value)<br />
              Furnished Home • Let Us Start In Your Worst Area FREE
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
              *Square footage limits may apply. Test spot performed before payment required.
            </p>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM STATEMENT SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
            Why Do Carpets Get Dirty So Fast After Cleaning?
          </h2>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-xl leading-relaxed mb-6">
              If you've hired carpet cleaners before, you've probably noticed your carpets look great for a few weeks... then <strong>dirt and stains seem to reappear even faster than before</strong>. This isn't your imagination.
            </p>

            <p className="text-xl leading-relaxed mb-6">
              <strong>The problem?</strong> Most carpet cleaning companies use harsh soaps and detergents that leave behind sticky residue. This residue acts like a magnet, attracting dirt, dust, and grime. Within days, your carpets look dirty again - sometimes worse than before.
            </p>

            <p className="text-xl leading-relaxed mb-6">
              <strong>Even worse:</strong> Those same soaps and chemicals can be harmful to your family and pets, causing respiratory issues, skin irritation, and toxic exposure.
            </p>

            <p className="text-2xl font-bold text-blue-600 text-center mt-8">
              You deserve better.
            </p>
          </div>
        </div>
      </section>

      {/* 4. THE DIRT FREE SOLUTION SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            The Dirt Free Difference: Chemical-Free Cleaning That Actually Works
          </h2>

          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-blue-600">
              Our Proprietary "Super Water" Technology
            </h3>

            <p className="text-lg text-gray-700 mb-6">
              Dirt Free Carpet doesn't use harsh chemicals, soaps, or detergents. Instead, we use a revolutionary cleaning system developed exclusively for our company:
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8">
              <p className="text-lg font-semibold text-gray-900">
                <strong>"Super Water"</strong> - Altered molecular restructured water created through an advanced electrolysis process. This proprietary technology provides powerful cleaning abilities without ANY chemicals.
              </p>
            </div>

            <h4 className="text-xl font-bold mb-4 text-gray-900">How It Works:</h4>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-blue-600" />
                </div>
                <h5 className="font-bold mb-2 text-gray-900">Step 1</h5>
                <p className="text-gray-700">Our custom-built machines create Super Water on-demand using electrolysis</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplet className="w-8 h-8 text-blue-600" />
                </div>
                <h5 className="font-bold mb-2 text-gray-900">Step 2</h5>
                <p className="text-gray-700">High-alkaline water combined with non-toxic solutions breaks down dirt and grime</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-blue-600" />
                </div>
                <h5 className="font-bold mb-2 text-gray-900">Step 3</h5>
                <p className="text-gray-700"><strong>TRUCK POWERED</strong> diesel engine provides industrial-strength suction</p>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <span className="text-gray-700">Steam rinsing removes ALL soap and detergent residue - even residue left by previous cleaners</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <span className="text-gray-700">Free Speed Dry System accelerates drying time</span>
              </li>
            </ul>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <p className="text-xl font-bold text-green-900 mb-2">The Result:</p>
              <p className="text-lg text-gray-700">
                Carpets cleaned to the padding level, no chemical residue, no rapid re-soiling, safe for your family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY & EQUIPMENT SECTION */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            World's Strongest Machines - Custom Built, Not Store Bought
          </h2>

          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Why Our Equipment Matters
          </p>

          <div className="prose prose-lg prose-invert max-w-4xl mx-auto mb-12">
            <p className="text-lg">
              Dirt Free Carpet invested in building the most powerful carpet cleaning equipment in the industry. While our competitors use portable "slide-in units" with lawn mower-sized engines, we use:
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">TRUCK POWERED Equipment:</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-400" />
                <span>Diesel engine powerhouse (not electric or gas portable units)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-400" />
                <span>350-gallon filtered water tank on truck</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-400" />
                <span>Custom-built machines exclusive to Dirt Free Carpet</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-400" />
                <span>Industrial-strength suction and pressure</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-400" />
                <span>Professional-grade steam generation</span>
              </li>
            </ul>
          </div>

          <blockquote className="text-2xl italic text-center text-blue-300 mb-12 max-w-4xl mx-auto">
            "Our process of cleaning is determined by the results we demand to produce for our customers, not by the budget we have to purchase the machinery."
          </blockquote>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-white font-bold">Feature</th>
                    <th className="px-6 py-4 text-left text-white font-bold">Dirt Free Carpet</th>
                    <th className="px-6 py-4 text-left text-white font-bold">Typical Competitors</th>
                  </tr>
                </thead>
                <tbody className="text-gray-900">
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Power Source</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">TRUCK POWERED Diesel Engine</span></td>
                    <td className="px-6 py-4 text-red-600">Portable "Slide-in" Gas Unit</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Water Capacity</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">350 Gallons</span></td>
                    <td className="px-6 py-4 text-red-600">10-20 Gallons</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Equipment Type</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Custom-Built Exclusive</span></td>
                    <td className="px-6 py-4 text-red-600">Store-Bought Standard</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Cleaning Solution</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Chemical-Free "Super Water"</span></td>
                    <td className="px-6 py-4 text-red-600">Harsh Soaps & Detergents</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="px-6 py-4 font-semibold">Residue Left Behind</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">ZERO</span></td>
                    <td className="px-6 py-4 text-red-600">Attracts Dirt & Re-soiling</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 font-semibold">Dry Time</td>
                    <td className="px-6 py-4"><span className="text-green-600 font-bold">Fraction of Normal</span></td>
                    <td className="px-6 py-4 text-red-600">24-48 Hours</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BENEFITS SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Why Families Choose Dirt Free Carpet Cleaning
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Health & Safety Benefits */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-600 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Health & Safety Benefits
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Chemical-Free & Non-Toxic</strong>
                    <p className="text-sm text-gray-600">Safe enough to drink (proven on TV!)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Perfect for Children & Pets</strong>
                    <p className="text-sm text-gray-600">No harsh fumes or residues</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Allergy & Asthma Friendly</strong>
                    <p className="text-sm text-gray-600">Removes allergens without adding irritants</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">No Respiratory Issues</strong>
                    <p className="text-sm text-gray-600">Breathe easy during and after cleaning</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Performance Benefits */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-600 flex items-center gap-2">
                <Zap className="w-6 h-6" />
                Performance Benefits
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Deep Cleaning to Padding</strong>
                    <p className="text-sm text-gray-600">Not just surface cleaning</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Removes Soap Residue</strong>
                    <p className="text-sm text-gray-600">Even from previous cleaners</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Prevents Rapid Re-Soiling</strong>
                    <p className="text-sm text-gray-600">Stays cleaner longer</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Restores Carpet Appearance</strong>
                    <p className="text-sm text-gray-600">Like-new results</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Convenience Benefits */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-600 flex items-center gap-2">
                <Clock className="w-6 h-6" />
                Convenience Benefits
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Fast Drying Time</strong>
                    <p className="text-sm text-gray-600">Ready in fraction of normal time</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Free Speed Dry System</strong>
                    <p className="text-sm text-gray-600">Included with service</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Test Spot Before Payment</strong>
                    <p className="text-sm text-gray-600">See results first</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
                  <div>
                    <strong className="text-gray-900">Certified Technicians</strong>
                    <p className="text-sm text-gray-600">Professional, courteous service</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE DIRT FREE PROCESS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            How We Clean Your Carpets - Step by Step
          </h2>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Free Test Spot in Your Worst Area</h3>
                <p className="text-lg text-gray-700">
                  We start by cleaning your most challenging spot - completely free. This lets you see our results before committing to the service. If you're not impressed, we pack up and leave. No pressure, no payment required yet.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Preparation & Pre-Treatment</h3>
                <p className="text-lg text-gray-700">
                  Our certified technicians assess your carpet type and any problem areas. We pre-treat stains and high-traffic areas with our non-toxic solutions.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900"><strong>TRUCK POWERED</strong> Steam Cleaning</h3>
                <p className="text-lg text-gray-700">
                  Using our diesel-powered truck equipment, we apply Super Water through our custom-built machines. The combination of high-alkaline water and industrial-strength suction deep cleans to the padding level.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Complete Steam Rinsing</h3>
                <p className="text-lg text-gray-700">
                  This is the critical step most companies skip. We thoroughly steam rinse your carpets to remove ALL soap and detergent residue - including residue left by previous cleaners. This prevents rapid re-soiling.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                5
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Free Speed Dry System</h3>
                <p className="text-lg text-gray-700">
                  We deploy our complimentary Speed Dry system to accelerate drying time. Your carpets will be ready for light traffic in just a fraction of the typical dry time.
                </p>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                6
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Final Inspection & Guarantee</h3>
                <p className="text-lg text-gray-700">
                  We walk through with you to ensure complete satisfaction. Our 7-day callback window covers any spots that return (as long as you approved the test spot).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SPECIAL FEATURES SECTION */}
      <section className="py-16 md:py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Exclusive Features You Won't Find Anywhere Else
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Droplet className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">"Super Water" Technology</h3>
              <p className="text-gray-700">
                Our proprietary altered molecular restructured water is created on-demand through electrolysis. It's so safe, our owner drank it on live TV - the first person in history to drink carpet cleaning water and survive! This exclusive technology is only available through Dirt Free Carpet's custom-built machines.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Soap Residue Removal</h3>
              <p className="text-gray-700">
                We don't just clean your carpets - we remove the soap and detergent residue left behind by other cleaning companies (and even household spot removers). This prevents the "dirt magnet" effect that causes rapid re-soiling.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">No Over-Wetting</h3>
              <p className="text-gray-700">
                Our <strong>TRUCK POWERED</strong> equipment provides precise water control and powerful extraction. We solve the two major obstacles in carpet cleaning: over-wetting and chemical residue.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Test Spot Guarantee</h3>
              <p className="text-gray-700">
                Every job starts with a free test spot in your worst area. You see our results before paying a dime. If you approve the test spot, we guarantee those results throughout your home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Continue with remaining sections in next part... */}
      {/* Due to character limits, I'll create the remaining sections as a continuation */}

      {/* 9. PRICING & PACKAGES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Transparent Pricing - No Hidden Fees
          </h2>

          <div className="max-w-4xl mx-auto">
            {/* Featured Special */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-8 mb-8">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 mb-4">
                  <Home className="w-8 h-8" />
                  <span className="text-2xl font-bold">FEATURED SPECIAL</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-4">3 Rooms for $99</h3>
                <ul className="text-lg space-y-2 mb-6">
                  <li>✓ Includes FREE Speed Dry System ($90 value)</li>
                  <li>✓ Furnished home</li>
                  <li>✓ Let us start in your WORST area FREE</li>
                  <li className="text-sm text-orange-100">*Square footage limits may apply</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Additional Services */}
              <div className="bg-slate-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Additional Services Available:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Extra rooms - priced per room</li>
                  <li>• Hallways and stairs - special pricing</li>
                  <li>• Heavy soil treatment - if needed</li>
                  <li>• Pet stain & odor removal - add-on available</li>
                  <li>• Scotchgard protection - optional upgrade</li>
                </ul>
              </div>

              {/* FREE with Every Service */}
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">FREE with Every Service:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    $40 Gift Certificate
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Test spot demonstration
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Speed Dry System
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Professional carpet assessment
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-bold mb-4 text-gray-900">What's Included:</h3>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Complete steam cleaning to padding</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Soap residue removal</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Steam rinsing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Speed Dry system</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">7-day callback guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Certified technician service</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get Free Estimate
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. TRUST & CREDIBILITY SECTION */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Trusted by Houston Families Since 1990
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Years of Excellence */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-blue-400">35+ Years of Excellence</h3>
              <p className="text-lg text-gray-300 mb-6">
                Established in 1990, Dirt Free Carpet has been serving Houston families for over three decades with our revolutionary chemical-free cleaning system.
              </p>

              <h4 className="text-xl font-bold mb-4 text-blue-400">Featured on Local Television:</h4>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>KHOU Great Day Houston</span>
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>KENS5 Great Day SA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>News4SanAntonio</span>
                </li>
              </ul>
              <p className="text-gray-300 italic">
                Our owner Aubrey Thoede demonstrated our Super Water technology on live TV - and even drank it!
              </p>
            </div>

            {/* Awards & Recognition */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-blue-400">Awards & Recognition</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                  <Award className="w-12 h-12 mx-auto mb-3 text-yellow-400" />
                  <p className="font-semibold">Nextdoor Favorite</p>
                  <p className="text-sm text-gray-400">2022</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                  <Star className="w-12 h-12 mx-auto mb-3 text-yellow-400" />
                  <p className="font-semibold">A+ BBB Rating</p>
                  <p className="text-sm text-gray-400">Accredited</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                  <Clock className="w-12 h-12 mx-auto mb-3 text-yellow-400" />
                  <p className="font-semibold">35+ Years</p>
                  <p className="text-sm text-gray-400">In Business</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
                  <Users className="w-12 h-12 mx-auto mb-3 text-yellow-400" />
                  <p className="font-semibold">Thousands</p>
                  <p className="text-sm text-gray-400">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Testimonials */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center text-blue-400">What Our Customers Say</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "My carpets have never looked better! The technician was professional and the chemical-free system was perfect for my kids and dogs."
                </p>
                <p className="text-sm text-blue-400 font-semibold">— Sarah M., Katy, TX</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "I've used Dirt Free for many years, they are the very best. No more rapid re-soiling like with other companies!"
                </p>
                <p className="text-sm text-blue-400 font-semibold">— Michael R., Houston, TX</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "These guys do a really good job. Your carpets look new again. I won't use anyone else."
                </p>
                <p className="text-sm text-blue-400 font-semibold">— Jennifer L., Cypress, TX</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {/* FAQ Items */}
            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>Is your cleaning process really safe for children and pets?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Absolutely! Our chemical-free "Super Water" system is so safe that our owner drank it on live TV. We use no harsh soaps, chemicals, or detergents. Your family and pets can safely walk on carpets immediately after cleaning (though we recommend letting them dry first for comfort).
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>How long will my carpets take to dry?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Thanks to our <strong>TRUCK POWERED</strong> equipment and Free Speed Dry System, your carpets will dry in a fraction of typical drying time - usually just a few hours for light traffic. This is dramatically faster than the 24-48 hours required by competitors using portable units.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>What makes Dirt Free different from other carpet cleaners?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Three major differences: (1) <strong>TRUCK POWERED</strong> diesel engine equipment vs. portable "slide-in" units, (2) Proprietary "Super Water" technology that's chemical-free, and (3) Complete soap residue removal - we even remove residue left by other cleaners. This prevents rapid re-soiling.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>Will you really do a free test spot before I pay?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Yes! Every service starts with a free test spot in your worst area. You see our results first. If you're not impressed, we pack up and leave with no charge. If you approve the test spot, we guarantee those results throughout your home with our 7-day callback window.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>What is "Super Water" exactly?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Super Water is our proprietary altered molecular restructured water created through an advanced electrolysis process. It provides powerful cleaning abilities without any chemicals. This technology is exclusive to Dirt Free Carpet's custom-built machines and cannot be purchased on the open market.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>Do you remove soap residue from other cleaners?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Yes! This is one of our specialties. Most carpet cleaners leave behind soap and detergent residue that attracts dirt like a magnet. We thoroughly steam rinse to remove ALL residue - even residue from previous cleaners and household spot removers. This is why carpets cleaned by Dirt Free stay cleaner longer.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>What areas do you service?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  We serve Houston, Katy, Cypress, Tomball, Spring, Conroe, Sugarland, Missouri City, Mission Bend, Fresno, Pearland, Lake Jackson, Humble, Kingwood, Baytown, Deer Park, South Houston, and Clear Lake.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>Do you offer same-day service?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Contact us for availability. We do our best to accommodate urgent requests and offer emergency services for water damage situations.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>What if a spot comes back after cleaning?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  We offer a 7-day callback window for any spots that return - as long as you approved the test spot initially. This guarantee gives you peace of mind that our results are lasting.
                </p>
              </div>
            </details>

            <details className="group bg-slate-50 rounded-lg">
              <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-gray-900">
                <span>How powerful is your equipment compared to competitors?</span>
                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-gray-700">
                <p>
                  Our truck-mounted diesel engine system is significantly more powerful than portable "slide-in units" or rental machines. We have a 350-gallon water tank and custom-built machines that provide industrial-strength cleaning power. Most competitors use small portable units with engines the size of lawn mowers.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* 12. SERVICE AREA SECTION */}
      <section className="py-16 md:py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-900">
            Proudly Serving Greater Houston
          </h2>

          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-xl font-bold mb-6 text-center text-gray-900">Primary Service Areas:</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Houston', 'Katy', 'Cypress', 'Tomball', 'Spring', 'Conroe', 'Sugarland', 'Missouri City', 'Mission Bend', 'Fresno', 'Pearland', 'Lake Jackson', 'Humble', 'Kingwood', 'Baytown', 'Deer Park', 'South Houston', 'Clear Lake'].map((city) => (
                <Link
                  key={city}
                  href={`/service-areas/${city.toLowerCase().replace(' ', '-')}`}
                  className="bg-white hover:bg-blue-600 hover:text-white text-gray-700 font-semibold px-4 py-2 rounded-lg transition-colors border border-gray-200 hover:border-blue-600"
                >
                  {city}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">Why Choose a Local Houston Company?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <div>
                  <strong className="text-gray-900">Fast response times</strong>
                  <p className="text-sm text-gray-600">in your area</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <div>
                  <strong className="text-gray-900">Local knowledge</strong>
                  <p className="text-sm text-gray-600">Houston-area carpets and conditions</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <div>
                  <strong className="text-gray-900">Support local business</strong>
                  <p className="text-sm text-gray-600">Houston owned and operated</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-green-600" />
                <div>
                  <strong className="text-gray-900">35+ years serving</strong>
                  <p className="text-sm text-gray-600">your neighbors</p>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-700 mb-4">Not sure if we service your area?</p>
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-lg"
              >
                <Phone className="w-5 h-5" />
                Call us: (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 13. RELATED SERVICES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Complete Home Cleaning Solutions
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pet Stain & Odor Removal */}
            <Link href="/services/pet-stain-removal" className="group">
              <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Shield className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Pet Stain & Odor Removal</h3>
                <p className="text-gray-700 mb-4">
                  Guaranteed removal of pet stains and odors using proprietary products. Safe for pets and family.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Upholstery Cleaning */}
            <Link href="/services/upholstery" className="group">
              <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Home className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Upholstery Cleaning</h3>
                <p className="text-gray-700 mb-4">
                  Same chemical-free technology for sofas, chairs, and furniture.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Tile & Grout Cleaning */}
            <Link href="/services/tile-grout" className="group">
              <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Droplet className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Tile & Grout Cleaning</h3>
                <p className="text-gray-700 mb-4">
                  Restore your tile floors to original shine with our TRUCK POWERED system.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Water Damage Restoration */}
            <Link href="/services/water-damage" className="group">
              <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Zap className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Water Damage Restoration</h3>
                <p className="text-gray-700 mb-4">
                  Emergency water extraction and restoration services available 24/7.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 14. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Experience the Dirt Free Difference?
          </h2>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <p className="text-2xl font-bold mb-2">Special Offer: 3 Rooms for $99</p>
            <p className="text-lg text-blue-100">
              Includes FREE Speed Dry System • FREE Test Spot in Your Worst Area
            </p>
          </div>

          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Your family deserves clean carpets without harsh chemicals. Our proprietary Super Water technology and <strong>TRUCK POWERED</strong> equipment deliver results that last - without soap residue, rapid re-soiling, or toxic exposure.
          </p>

          <h3 className="text-2xl font-bold mb-6">Get Started Today:</h3>

          <div className="space-y-6 mb-8">
            <a
              href="tel:7137302782"
              className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-5 rounded-lg text-xl transition-colors mx-auto max-w-md"
            >
              <Phone className="w-6 h-6" />
              Call Now: (713) 730-2782
            </a>
            <p className="text-sm text-blue-100">Available Monday-Friday 8AM-6PM, Sunday 10AM-4PM</p>

            <Link
              href="/quote"
              className="flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-5 rounded-lg text-xl transition-colors mx-auto max-w-md"
            >
              Request Free Estimate Online
              <ArrowRight className="w-6 h-6" />
            </Link>
            <p className="text-sm text-blue-100">Get a custom quote for your home</p>

            <a
              href="mailto:dirtfreecarpet@ymail.com"
              className="flex items-center justify-center gap-3 text-white hover:text-blue-200 font-semibold transition-colors"
            >
              <Mail className="w-5 h-5" />
              dirtfreecarpet@ymail.com
            </a>
          </div>

          <div className="border-t border-white/20 pt-8">
            <p className="text-2xl font-bold mb-4">100% Satisfaction Guaranteed</p>
            <p className="text-blue-100">
              Free test spot • No payment until you're impressed • 7-day callback window
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
