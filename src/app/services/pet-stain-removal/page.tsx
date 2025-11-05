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
  Droplet,
  Users,
  Sparkles,
  AlertTriangle,
  Home,
  Package,
  Wind,
  Zap,
  CircleAlert,
  ThumbsUp,
  PawPrint
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pet Stain & Odor Removal Houston | Guaranteed Results | Dirt Free',
  description: '100% guaranteed pet odor elimination in Houston. Safe for pets and family. Removes dog & cat urine stains and smells permanently. Free test treatment. Call (713) 730-2782',
  keywords: 'pet stain removal Houston, dog urine smell removal, cat odor elimination, pet odor removal Katy, puppy accident cleaning, pet stain cleaning Houston, cat urine removal, dog pee smell',
  openGraph: {
    title: 'Guaranteed Pet Stain & Odor Removal - Houston - Dirt Free',
    description: 'Pet-safe, guaranteed odor elimination. Free test treatment. We love your pets too!',
    type: 'website',
  },
}

export default function PetStainRemovalPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Pet Stain and Odor Removal",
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
              "description": "100% Pet Odor Elimination Guarantee - Free Test Treatment"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Pet Stain & Odor Removal Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Spot Treatment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Deep Area Treatment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Full Home Treatment"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Subfloor Treatment"
                  }
                }
              ]
            }
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <PawPrint className="w-4 h-4" />
                  Pet-Safe Certified
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Shield className="w-4 h-4" />
                  Guaranteed Results
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Award className="w-4 h-4" />
                  Since 1990
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Guaranteed Pet Stain & Odor Removal in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-green-100">
                We Love Your Pets Too - Safe, Effective, Permanent Odor Elimination
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">100% Odor Elimination Guarantee</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Safe for Pets, Kids, and Your Entire Family</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Removes Stains Other Companies Can't</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Proprietary Pet-Specific Treatment System</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get Guaranteed Results
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-green-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
              </div>

              <p className="mt-6 text-sm text-green-100">
                ✨ Free Test Spot - See Results Before You Pay
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/60">
                  <Heart className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm">Hero Image: Happy pet owner with clean carpet and beloved pet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMPATHY OPENING SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              You Love Your Pets. We Get It.
            </h2>
            <p className="text-xl text-gray-700">
              And We're Here to Help - Not Judge
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-xl leading-relaxed mb-6">
              Your pets are family. They bring joy, companionship, and unconditional love into your home every single day.
            </p>

            <p className="text-xl leading-relaxed mb-6">
              <strong>But let's be honest about the challenges:</strong>
            </p>

            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <CircleAlert className="w-6 h-6 text-orange-600" />
                The accidents.
              </h3>
              <p className="text-gray-700">
                Whether it's a new puppy still learning, an aging dog with control issues, a stressed cat, or just an unfortunate incident - pet accidents happen. You clean them up immediately, but somehow the smell lingers. Or worse - it comes back.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
                The frustration.
              </h3>
              <p className="text-gray-700">
                You've tried everything: rental machines, grocery store cleaners, enzyme treatments, baking soda, vinegar, that "miracle" product from TV. Some work temporarily. Most don't work at all. The stain might fade, but that smell... it just won't go away.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Users className="w-6 h-6 text-orange-600" />
                The embarrassment.
              </h3>
              <p className="text-gray-700">
                You smell it the moment you walk in the door. You worry that guests smell it too (they probably do). You love your home, but you're embarrassed to have people over.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Heart className="w-6 h-6 text-orange-600" />
                The guilt.
              </h3>
              <p className="text-gray-700">
                You wonder if you should give up your pet, but they're family. You can't imagine life without them. You just wish someone could actually solve this problem.
              </p>
            </div>

            <div className="bg-green-600 text-white rounded-2xl p-8 text-center">
              <p className="text-2xl font-bold mb-4">
                We understand. And we can help.
              </p>
              <p className="text-lg">
                For over 35 years, we've helped thousands of Houston pet owners eliminate pet odors permanently - while keeping their beloved pets safe and healthy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE SCIENCE OF PET ODORS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Why Pet Odors Won't Go Away
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            (And What Actually Works)
          </p>

          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">The Problem Most Companies Don't Tell You:</h3>
            <p className="text-lg text-gray-700 mb-8">
              Pet urine doesn't just sit on top of your carpet. It soaks deep into the padding, sometimes reaching the subfloor. And as it sits there, it doesn't just dry up and disappear. It breaks down and creates three powerful odor-causing gases:
            </p>

            <h4 className="text-2xl font-bold mb-8 text-center text-gray-900">The Three Odor Culprits:</h4>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Wind className="w-8 h-8 text-red-600" />
                  <h5 className="text-xl font-bold text-gray-900">1. Ammonia 💨</h5>
                </div>
                <p className="text-gray-700">
                  That sharp, nose-burning smell you notice immediately. Water-soluble but needs proper extraction to remove completely.
                </p>
              </div>

              <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Wind className="w-8 h-8 text-orange-600" />
                  <h5 className="text-xl font-bold text-gray-900">2. Amines 💨</h5>
                </div>
                <p className="text-gray-700">
                  Fishy, pungent odors that develop as urine breaks down. These stick to everything and intensify over time.
                </p>
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Wind className="w-8 h-8 text-purple-600" />
                  <h5 className="text-xl font-bold text-gray-900">3. Mercaptan 💨</h5>
                </div>
                <p className="text-gray-700">
                  The same compound in skunk spray. Yes, really. This is why old pet urine smells so unbearably strong. It's designed by nature to mark territory permanently.
                </p>
              </div>
            </div>

            <div className="bg-slate-100 rounded-xl p-8 mb-8">
              <h4 className="text-2xl font-bold mb-6 text-gray-900">Why Your DIY Methods Fail:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-red-600 text-2xl">❌</span>
                  <div>
                    <strong className="text-gray-900">Rental Machines:</strong>
                    <p className="text-gray-700">Don't have the power to reach padding or subfloor</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-600 text-2xl">❌</span>
                  <div>
                    <strong className="text-gray-900">Grocery Store Cleaners:</strong>
                    <p className="text-gray-700">Only mask odor temporarily, don't neutralize gases</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-600 text-2xl">❌</span>
                  <div>
                    <strong className="text-gray-900">Enzyme Products:</strong>
                    <p className="text-gray-700">Can work on fresh accidents but fail on set-in odors</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-600 text-2xl">❌</span>
                  <div>
                    <strong className="text-gray-900">Baking Soda/Vinegar:</strong>
                    <p className="text-gray-700">Surface-level treatment, can't reach odor source</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-600 text-2xl">❌</span>
                  <div>
                    <strong className="text-gray-900">Air Fresheners:</strong>
                    <p className="text-gray-700">Just cover up the smell (and often make it worse)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-4">The Real Solution:</h4>
              <p className="text-lg mb-4">You need three things:</p>
              <ol className="space-y-3 text-lg">
                <li className="flex items-start gap-3">
                  <span className="font-bold">1.</span>
                  <span><strong>Power</strong> to reach deep into padding and subfloor where odor hides</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">2.</span>
                  <span><strong>Chemistry</strong> that actually neutralizes odor-causing gases (not just covers them)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold">3.</span>
                  <span><strong>Expertise</strong> to identify all affected areas (even ones you can't see)</span>
                </li>
              </ol>
              <p className="text-xl font-bold mt-6 text-center">
                That's exactly what we provide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE DIRT FREE SOLUTION SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Our Guaranteed Pet Odor Elimination System
          </h2>

          <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            We don't just clean pet stains - we permanently eliminate the odor source using a proven system developed over 35 years of experience.
          </p>

          <h3 className="text-2xl font-bold mb-8 text-center text-green-600">
            Proprietary 4-Step Treatment Process
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Step 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-gray-900">Complete Odor Detection</h4>
                  <p className="text-gray-700 mb-4">
                    We identify ALL affected areas - not just the obvious spots. Using specialized detection methods, we find hidden accidents your pet may have had months or years ago. These hidden spots are often the source of "mystery odors" that won't go away.
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mb-2">What We Find:</p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Visible recent accidents</li>
                    <li>• Old, set-in stains you forgot about</li>
                    <li>• Hidden accidents under furniture</li>
                    <li>• Odor in padding not visible on surface</li>
                    <li>• Contamination that reached subfloor</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-gray-900">Deep Extraction with TRUCK POWERED Equipment</h4>
                  <p className="text-gray-700 mb-4">
                    Our industrial-strength truck-mounted equipment provides the suction power needed to extract contaminated padding material and neutralize subfloor odors. Portable machines simply cannot reach these deep layers.
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Power Specifications:</p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Diesel engine provides 10x the suction of portable units</li>
                    <li>• Reaches deep into padding and backing</li>
                    <li>• Can address subfloor contamination</li>
                    <li>• Complete removal of urine-soaked materials</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-gray-900">Proprietary Pet Treatment Application</h4>
                  <p className="text-gray-700 mb-4">
                    This is our secret weapon. We use proprietary Pet Stain & Odor Removal products developed specifically for neutralizing Ammonia, Amines, and Mercaptan gases. These aren't available in stores - they're professional-grade formulations that actually work.
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Treatment Features:</p>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Neutralizes odor at molecular level (doesn't just mask)</li>
                    <li>• Safe for pets immediately after treatment</li>
                    <li>• Non-toxic and chemical-free base</li>
                    <li>• Works on fresh AND set-in odors</li>
                    <li>• Effective on all pet types (dogs, cats, birds, rabbits, etc.)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border-t-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-gray-900">Verification & Guarantee</h4>
                  <p className="text-gray-700 mb-4">
                    We don't consider the job done until the odor is completely gone. We verify results with you before we leave, and we back it up with our guarantee.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="font-bold text-green-900 mb-2">Our Guarantee:</p>
                    <p className="text-gray-700">
                      If the odor returns, we return - free of charge. No questions asked. Your satisfaction is guaranteed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TREATMENT OPTIONS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Solutions for Every Situation
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We understand that every pet stain situation is different. That's why we offer flexible treatment options based on severity and your budget.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Spot Treatment */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
              <div className="text-4xl mb-4">💚</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Spot Treatment</h3>
              <p className="text-sm font-semibold text-green-700 mb-4">Best for: Recent accidents, isolated areas, fresh stains</p>

              <p className="font-semibold text-gray-900 mb-2">What's Included:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Treatment of specific identified stains</li>
                <li>• Deep extraction of affected areas</li>
                <li>• Proprietary odor neutralization</li>
                <li>• Verification that odor is eliminated</li>
              </ul>

              <p className="font-semibold text-gray-900 mb-2">Typical Situations:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Single accident from house-trained pet</li>
                <li>• Isolated spot treatment</li>
                <li>• One or two visible stains</li>
                <li>• Fresh accidents (within days/weeks)</li>
              </ul>

              <p className="text-sm font-semibold text-gray-900">Pricing: Based on number and size of spots treated</p>
            </div>

            {/* Deep Area Treatment */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="text-4xl mb-4">💙</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Deep Area Treatment</h3>
              <p className="text-sm font-semibold text-blue-700 mb-4">Best for: Multiple accidents, entire room, repeated incidents in one area</p>

              <p className="font-semibold text-gray-900 mb-2">What's Included:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Complete room or area treatment</li>
                <li>• Comprehensive odor detection</li>
                <li>• Deep padding extraction</li>
                <li>• Full area odor neutralization</li>
                <li>• Padding treatment if needed</li>
              </ul>

              <p className="font-semibold text-gray-900 mb-2">Typical Situations:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• New puppy with multiple accidents</li>
                <li>• Cat that has targeted specific room</li>
                <li>• High-traffic pet area with multiple old stains</li>
                <li>• Room with persistent odor</li>
              </ul>

              <p className="text-sm font-semibold text-gray-900">Pricing: Room-based or square footage pricing</p>
            </div>

            {/* Full Home Treatment */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="text-4xl mb-4">💜</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Full Home Treatment</h3>
              <p className="text-sm font-semibold text-purple-700 mb-4">Best for: Multiple rooms, set-in odors throughout home, severe situations</p>

              <p className="font-semibold text-gray-900 mb-2">What's Included:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Whole-home odor detection</li>
                <li>• Multi-room deep treatment</li>
                <li>• Subfloor treatment if necessary</li>
                <li>• Complete home odor elimination</li>
                <li>• Maximum guarantee coverage</li>
              </ul>

              <p className="font-semibold text-gray-900 mb-2">Typical Situations:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Multiple pets with accidents throughout home</li>
                <li>• Moved into home with previous pet owner</li>
                <li>• Elderly pet with ongoing control issues</li>
                <li>• Mystery odors throughout home</li>
              </ul>

              <p className="text-sm font-semibold text-gray-900">Pricing: Comprehensive home package (best value for multiple rooms)</p>
            </div>

            {/* Subfloor Treatment */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border-2 border-orange-200">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Subfloor Treatment</h3>
              <p className="text-sm font-semibold text-orange-700 mb-4">Best for: Severe cases where urine has reached wood subfloor</p>

              <p className="font-semibold text-gray-900 mb-2">What's Included:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Assessment of subfloor contamination</li>
                <li>• Specialized subfloor sealing treatment</li>
                <li>• Odor barrier application</li>
                <li>• Prevention of future odor seepage</li>
                <li>• Extended guarantee</li>
              </ul>

              <p className="font-semibold text-gray-900 mb-2">Typical Situations:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Urine has soaked through padding to wood</li>
                <li>• Persistent odor even after cleaning</li>
                <li>• Multiple accidents in same spot over time</li>
                <li>• Previous untreated accidents</li>
              </ul>

              <p className="text-sm font-semibold text-gray-900">Pricing: Assessed based on affected area and severity</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center max-w-2xl mx-auto">
            <h4 className="text-xl font-bold mb-4 text-gray-900">Not Sure Which Option You Need?</h4>
            <p className="text-gray-700 mb-6">
              No problem! When you call us, we'll ask a few simple questions to recommend the right treatment for your situation. Or, we can provide a free in-home assessment to give you an exact quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Get Personalized Quote
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-green-600 border-2 border-green-600 font-bold px-6 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAFETY FIRST SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Safe for Your Pets - That's a Promise
            </h2>
            <p className="text-xl text-gray-700">
              Your Pet's Safety is Our #1 Priority
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-700 text-center mb-8">
              We're pet owners too. We understand that your furry family members come first. That's why every product and process we use is specifically chosen for pet safety.
            </p>

            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold mb-6 text-green-700 text-center">100% Pet-Safe Treatment</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Non-Toxic Formula</p>
                    <p className="text-gray-700">Safe even if your pet licks treated area</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">No Harsh Chemicals</p>
                    <p className="text-gray-700">Won't irritate paws, noses, or skin</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Immediate Access</p>
                    <p className="text-gray-700">Pets can return to treated areas right away</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Veterinarian Approved</p>
                    <p className="text-gray-700">Safe for all pet types and ages</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Hypoallergenic</p>
                    <p className="text-gray-700">Won't trigger pet allergies or sensitivities</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-bold mb-6 text-blue-700 text-center">Safe for Your Entire Family</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Home className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Children</p>
                    <p className="text-gray-700">Crawling babies and toddlers can safely play on treated carpets</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Adults</p>
                    <p className="text-gray-700">No toxic fumes or respiratory irritants</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Pregnant Women</p>
                    <p className="text-gray-700">No harmful chemical exposure</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-900">Elderly</p>
                    <p className="text-gray-700">Gentle on sensitive systems</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-lg p-6 mb-8">
              <h4 className="font-bold text-lg mb-4 text-gray-900">What We Don't Use:</h4>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <span className="text-red-600 text-xl">❌</span>
                  <span className="text-gray-700">Harsh bleaches or ammonia-based cleaners</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-600 text-xl">❌</span>
                  <span className="text-gray-700">Toxic chemical solvents</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-600 text-xl">❌</span>
                  <span className="text-gray-700">Perfumes or artificial fragrances (that just mask odor)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-600 text-xl">❌</span>
                  <span className="text-gray-700">Harmful enzymes that can irritate skin</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-600 text-xl">❌</span>
                  <span className="text-gray-700">Anything we wouldn't use in our own homes with our own pets</span>
                </div>
              </div>
            </div>

            <div className="bg-green-600 text-white rounded-2xl p-8 text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-4" />
              <h4 className="text-2xl font-bold mb-4">Our Chemical-Free Approach:</h4>
              <p className="text-lg">
                We combine our proprietary "Super Water" technology with pet-specific odor neutralizers that are powerful enough to eliminate odor but gentle enough for your pet to lick. <strong>That's the standard we hold ourselves to.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE GUARANTEE SECTION */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 mx-auto mb-6 text-green-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Iron-Clad Odor Elimination Guarantee
            </h2>
            <p className="text-xl text-gray-300">
              We Don't Play Games with Guarantees
            </p>
          </div>

          <p className="text-lg text-gray-300 mb-8 text-center max-w-3xl mx-auto">
            When we say "guaranteed," we mean it. Not "probably" or "mostly" or "should work." We mean <strong className="text-white">100% odor elimination, guaranteed.</strong>
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-400" />
                If You Can Still Smell It, We Haven't Finished
              </h3>
              <p className="text-gray-300">
                We don't leave until you're satisfied. We verify results with you before we consider the job complete. If you can still detect odor, we keep working until it's gone.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-400" />
                If the Odor Returns, So Do We - Free
              </h3>
              <p className="text-gray-300">
                If a treated area develops odor again (within our guarantee period), we return at no additional charge. No questions asked. No fine print. No excuses.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-green-400" />
                Test Spot Before Payment
              </h3>
              <p className="text-gray-300">
                Like all our services, we perform a test treatment in your worst area before you pay anything. You see the results first. If you're not impressed, we pack up and leave. No charge.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <ThumbsUp className="w-6 h-6 text-green-400" />
                Honest Assessment Up Front
              </h3>
              <p className="text-gray-300">
                If we determine that carpet needs replacement (severe subfloor damage), we'll tell you honestly before starting treatment. We won't take your money for a job we can't fix.
              </p>
            </div>
          </div>

          <div className="bg-green-600 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-4">What Our Guarantee Covers:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Complete odor elimination in treated areas</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Stain removal (to extent possible based on damage)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Return visits if odor reappears (within guarantee period)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Honest communication about realistic expectations</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Professional service from start to finish</span>
              </div>
            </div>
          </div>

          <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-4">What's NOT Covered (Fair is Fair):</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-xl">❌</span>
                <span className="text-gray-300">New accidents after our service</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-xl">❌</span>
                <span className="text-gray-300">Areas not treated (if you declined treatment for certain spots)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-xl">❌</span>
                <span className="text-gray-300">Damage to carpet fibers from permanent staining (we eliminate odor, not damage)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-400 text-xl">❌</span>
                <span className="text-gray-300">Situations where subfloor replacement is needed (we'll advise you honestly)</span>
              </div>
            </div>
          </div>

          <div className="bg-white text-gray-900 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Why We Can Offer This Guarantee:</h3>
            <p className="text-lg">
              Simple: <strong>Our system works.</strong> We've refined this process over 35 years and thousands of pet stain removals. We know what works and what doesn't. When we say we can eliminate the odor, we mean it.
            </p>
          </div>
        </div>
      </section>

      {/* 8. COMMON PET SITUATIONS SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            We've Seen It All - And We Can Fix It
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Real situations from real pet owners - and how we solved them
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Situation 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">🐕</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The New Puppy</h3>
              <p className="text-sm text-gray-700 mb-4">
                "Our adorable new puppy had accidents all over the living room before we got him house-trained. We tried everything but the smell kept coming back."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Deep Area Treatment with complete padding extraction
              </p>
            </div>

            {/* Situation 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">🐈</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Angry Cat</h3>
              <p className="text-sm text-gray-700 mb-4">
                "After we moved, our cat started marking the bedroom carpet out of stress. The smell was unbearable and we were ready to replace all the carpet."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Room treatment with subfloor sealing - saved thousands vs. replacement
              </p>
            </div>

            {/* Situation 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Previous Owner</h3>
              <p className="text-sm text-gray-700 mb-4">
                "We bought a house and immediately noticed pet odors throughout. The seller never disclosed they had multiple pets. Mystery stains everywhere."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Full Home Treatment with complete odor detection and multi-room treatment
              </p>
            </div>

            {/* Situation 4 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">👴</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Senior Pet</h3>
              <p className="text-sm text-gray-700 mb-4">
                "Our beloved 14-year-old dog developed control issues. We wouldn't dream of giving him up, but the odor was affecting our quality of life."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Ongoing treatment plan with guarantee coverage
              </p>
            </div>

            {/* Situation 5 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Mystery Smell</h3>
              <p className="text-sm text-gray-700 mb-4">
                "We could smell pet odor when we walked in, but couldn't find the source. No visible stains anywhere. It was driving us crazy."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Professional detection found 7 hidden accidents under furniture
              </p>
            </div>

            {/* Situation 6 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Recurring Spot</h3>
              <p className="text-sm text-gray-700 mb-4">
                "Our dog kept going back to the same spot by the door. We cleaned it repeatedly but he was drawn back every time."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Deep extraction eliminated odor marker that was attracting pet
              </p>
            </div>

            {/* Situation 7 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">💨</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Guest Room Problem</h3>
              <p className="text-sm text-gray-700 mb-4">
                "We couldn't have guests stay over because the guest room reeked of cat urine. Too embarrassed to tell them why."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Complete room treatment - now proudly hosting guests again
              </p>
            </div>

            {/* Situation 8 */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">The Heat Activation</h3>
              <p className="text-sm text-gray-700 mb-4">
                "The smell seemed to disappear in winter but came roaring back every summer when it got hot. Houston humidity made it unbearable."
              </p>
              <p className="text-sm font-semibold text-green-700">
                ✅ Solution: Deep treatment eliminated heat-activated ammonia gases
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl font-semibold text-gray-900 mb-6">
              Sound Familiar? We Can Help.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Get Your Custom Solution
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. PROCESS & WHAT TO EXPECT SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            What to Expect During Your Service
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We want you to feel completely comfortable with our process
          </p>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Initial Contact & Consultation</h3>
                  <p className="text-gray-700 mb-3">
                    When you call us, we'll ask a few simple questions to understand your situation:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• Type of pet(s) you have</li>
                    <li>• Approximate number and location of accidents</li>
                    <li>• How long odors have been present</li>
                    <li>• What you've already tried</li>
                    <li>• Any special concerns (severe subfloor damage, selling home, etc.)</li>
                  </ul>
                  <p className="text-gray-700 mt-3">
                    Based on this, we'll recommend the appropriate treatment and provide a ballpark price range.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Arrival & Assessment</h3>
                  <p className="text-gray-700 mb-3">
                    Our technician arrives at your scheduled time and performs a thorough inspection:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• Walk-through to identify all affected areas</li>
                    <li>• Professional odor detection to find hidden problems</li>
                    <li>• Assessment of padding and subfloor condition</li>
                    <li>• Detailed explanation of findings</li>
                    <li>• Exact pricing before any work begins</li>
                  </ul>
                  <p className="text-green-700 font-semibold mt-3">
                    🐾 Your pets can stay home! Our products are safe, and most pets are curious and friendly during service.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Free Test Spot Treatment</h3>
                  <p className="text-gray-700 mb-3">
                    Before you commit to the full service, we treat your worst spot for free:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• You choose the worst area</li>
                    <li>• We perform our complete treatment process on that spot</li>
                    <li>• You evaluate the results</li>
                    <li>• If you're not impressed, we pack up and leave - no charge</li>
                    <li>• If you're satisfied, we proceed with the full treatment</li>
                  </ul>
                  <p className="text-blue-700 font-semibold mt-3 italic">
                    "This test spot policy has been our standard for 35 years. We want you to see proof before you pay."
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Complete Treatment Process</h3>
                  <p className="text-gray-700 mb-3">
                    Once you approve, we perform our comprehensive treatment:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• Pre-treatment of all affected areas</li>
                    <li>• TRUCK POWERED deep extraction (10x more powerful than portables)</li>
                    <li>• Application of proprietary pet odor neutralizer</li>
                    <li>• Subfloor treatment if necessary</li>
                    <li>• Final inspection and verification</li>
                  </ul>
                  <p className="text-gray-700 mt-3">
                    <strong>Time required:</strong> Spot treatments: 1-2 hours | Room treatment: 2-4 hours | Whole home: 4-8 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Verification & Walkthrough</h3>
                  <p className="text-gray-700 mb-3">
                    Before we consider the job complete:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• We walk through all treated areas with you</li>
                    <li>• You verify odor elimination to your satisfaction</li>
                    <li>• We explain drying time and care instructions</li>
                    <li>• We review our guarantee coverage</li>
                    <li>• Payment is collected only after you're satisfied</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 6 */}
            <div className="bg-green-50 border-l-4 border-green-600 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                  6
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Post-Service Support</h3>
                  <p className="text-gray-700 mb-3">
                    After we leave:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-700 ml-4">
                    <li>• Carpets dry in 6-12 hours (faster than standard cleaning)</li>
                    <li>• Pets can safely return to treated areas immediately</li>
                    <li>• We provide prevention tips for future accidents</li>
                    <li>• We're available by phone for any questions</li>
                    <li>• Our guarantee coverage begins immediately</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. PRICING & PACKAGES SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Honest, Transparent Pricing
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            No hidden fees. No surprises. Just honest pricing for effective results.
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">How Pet Stain Pricing Works</h3>
              <p className="text-gray-700 mb-6">
                Unlike standard carpet cleaning, pet stain removal pricing depends on several factors:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Factors That Affect Price:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Number of affected areas</li>
                    <li>• Size of contaminated areas</li>
                    <li>• Severity of contamination</li>
                    <li>• How long odors have been present</li>
                    <li>• Whether padding is affected</li>
                    <li>• Subfloor treatment needed</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">What You Get For Your Investment:</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Complete odor elimination (not masking)</li>
                    <li>• TRUCK POWERED deep extraction</li>
                    <li>• Proprietary treatment products</li>
                    <li>• 35+ years of expertise</li>
                    <li>• 100% satisfaction guarantee</li>
                    <li>• Free return visits if needed</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Typical Spot Treatment */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-green-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Spot Treatment</h3>
                <p className="text-3xl font-bold text-green-600 mb-2">$100-250</p>
                <p className="text-sm text-gray-600 mb-4">Typical range</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>1-3 isolated stains</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Fresh to moderate age</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Surface to padding level</span>
                  </li>
                </ul>
              </div>

              {/* Typical Room Treatment */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-blue-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Room Treatment</h3>
                <p className="text-3xl font-bold text-blue-600 mb-2">$250-600</p>
                <p className="text-sm text-gray-600 mb-4">Typical range</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Complete room treatment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Multiple stains in area</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Deep padding treatment</span>
                  </li>
                </ul>
              </div>

              {/* Typical Whole Home */}
              <div className="bg-white rounded-xl p-6 shadow-sm border-2 border-purple-200">
                <h3 className="text-lg font-bold mb-3 text-gray-900">Whole Home</h3>
                <p className="text-3xl font-bold text-purple-600 mb-2">$600-1500+</p>
                <p className="text-sm text-gray-600 mb-4">Typical range</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Multiple rooms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Comprehensive detection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Subfloor treatment if needed</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Get Your Exact Price</h3>
              <p className="text-lg mb-6">
                Every situation is unique. Call us for a personalized quote based on your specific needs - or schedule a free in-home assessment for an exact price.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-green-600 font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-lg transition-colors"
                >
                  Request Free Assessment
                </Link>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                Why Our Pricing is Worth It
              </h4>
              <p className="text-gray-700 mb-4">
                Yes, professional pet odor removal costs more than a rental machine or DIY product. Here's why it's worth the investment:
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Actually works</strong> - eliminates odor permanently (DIY is temporary at best)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Saves carpet replacement</strong> - $3,000-10,000 in new carpet vs. $300-1,500 treatment</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Protects home value</strong> - pet odors destroy resale value</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Improves quality of life</strong> - no more embarrassment, no more holding your breath</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600">✓</span>
                  <span><strong>Guaranteed results</strong> - we return free if odor comes back</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. BEFORE & AFTER SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Real Results From Real Houston Homes
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            See the transformation - these are actual customer results
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Before/After 1 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Severe puppy training accidents - Living room</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Katy Family - Multiple Puppy Accidents</h3>
              <p className="text-sm text-gray-700 mb-3">
                "We had tried three different carpet cleaners and two rental machines. The smell kept coming back every time it got humid. Dirt Free found 12 hidden accidents we didn't even know about and eliminated the odor completely."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Treatment:</strong> Deep Area Treatment with padding extraction
              </p>
            </div>

            {/* Before/After 2 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Cat marking territory - Master bedroom</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sugar Land - Stressed Cat Marking</h3>
              <p className="text-sm text-gray-700 mb-3">
                "After our move, our cat started marking the bedroom. The smell was so bad we had to sleep in the guest room. We were quoted $4,000 for carpet replacement. Dirt Free saved our carpet for a fraction of that cost."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Treatment:</strong> Room Treatment with subfloor sealing
              </p>
            </div>

            {/* Before/After 3 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Previous owner pet damage - Whole home</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cypress - Inherited Pet Odors</h3>
              <p className="text-sm text-gray-700 mb-3">
                "We bought a foreclosure that had severe pet damage throughout. The bank wouldn't cover new carpet. Dirt Free treated the entire house and eliminated odors we thought would never go away. Saved us $8,000 in replacement costs."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Treatment:</strong> Full Home Treatment with comprehensive detection
              </p>
            </div>

            {/* Before/After 4 */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <p className="font-semibold mb-2">Before / After Comparison</p>
                  <p className="text-sm">Senior dog accidents - Multiple rooms</p>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">The Woodlands - Elderly Pet</h3>
              <p className="text-sm text-gray-700 mb-3">
                "Our 15-year-old lab was having accidents multiple times per day. We love him too much to give him up, but the odor was unbearable. Dirt Free set up a maintenance plan that keeps our home fresh and odor-free."
              </p>
              <p className="text-xs text-gray-600">
                <strong>Treatment:</strong> Multi-room treatment with ongoing maintenance
              </p>
            </div>
          </div>

          <div className="bg-green-600 text-white rounded-xl p-8 text-center max-w-3xl mx-auto">
            <Star className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Your Home Could Be Next</h3>
            <p className="text-lg mb-6">
              Join thousands of Houston pet owners who have permanently eliminated pet odors from their homes
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-green-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Pet Stain Removal Questions Answered
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            Real answers to the questions Houston pet owners ask us every day
          </p>

          <div className="space-y-4">
            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Will the odor really be 100% gone?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Yes. When we say 100%, we mean it. Our process neutralizes the odor-causing gases at the molecular level, so the smell doesn't come back. That's why we can offer our guarantee. If you can still smell it, we haven't finished.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Is it really safe for my pets?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Absolutely. Our proprietary treatment is non-toxic and safe even if your pet licks the treated area. We're pet owners ourselves - we would never use anything in your home that we wouldn't use in ours. Your pets can safely return to treated areas immediately after service.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How is this different from regular carpet cleaning?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Regular carpet cleaning focuses on surface dirt and appearance. Pet stain removal requires reaching deep into padding and sometimes subfloor to eliminate odor sources that regular cleaning can't touch. We use specialized detection, deeper extraction, and proprietary pet odor neutralizers - not just standard cleaning solutions.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Can you remove old pet stains from previous owners?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! In fact, this is one of the most common situations we handle. Old, set-in stains often require more intensive treatment (sometimes including subfloor sealing), but we can eliminate the odor. We've successfully treated homes with pet damage that's years old.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>What if my pet has an accident after you clean?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                New accidents after service aren't covered by our guarantee (fair is fair). However, if you catch a fresh accident quickly and call us, we can often treat just that spot at a minimal additional cost. We also provide tips for immediate cleanup to prevent new accidents from setting in.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How long does the treatment take?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                It depends on the severity: Spot treatments typically take 1-2 hours. A single room might take 2-4 hours. Whole-home treatments can take 4-8 hours. We'll give you an accurate time estimate during your assessment.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>How long before carpets dry?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Typically 6-12 hours, though Houston humidity can affect drying time. Our TRUCK POWERED equipment extracts more water than portable units, so drying is actually faster than standard carpet cleaning. You can walk on carpets immediately with clean feet, and pets can safely return right away.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Do I need to move furniture?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                We move light furniture (chairs, small tables) as part of our service. For heavy furniture (sofas, beds, entertainment centers), we work around them. If we suspect contamination under heavy furniture, we'll discuss moving options with you.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>What if the padding is saturated with urine?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Our deep extraction process can treat saturated padding in most cases. For severe situations, we may recommend padding replacement in specific areas (which costs much less than replacing all carpet). We'll assess and give you honest recommendations before starting work.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Can you detect stains I can't see?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Yes. We use professional detection methods to find hidden accidents that aren't visible to the naked eye. This is critical - hidden stains are often the source of "mystery odors" that won't go away. Finding ALL contaminated areas is key to complete odor elimination.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Will this work on cat urine? I've heard it's impossible to remove.</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Cat urine is definitely more challenging than dog urine (higher ammonia concentration, more pungent), but not impossible. We've successfully eliminated cat urine odor from thousands of Houston homes. The key is reaching deep enough and using the right chemistry - which is exactly what our system does.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Do you charge extra for severe pet stains?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                Pricing is based on the number and severity of affected areas. More severe contamination requires more treatment, so yes, it typically costs more than a few isolated spots. However, we provide exact pricing before starting work - no surprises.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>Should I be there during the service?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                You'll need to be there for the initial assessment and final walkthrough. Many customers stay for the entire service, while others run errands and return for the final inspection. Your choice - we're comfortable either way.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>What about hardwood floors with pet stains?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                We can treat hardwood floors, though the process is different than carpet. Pet urine can soak into wood grain and between planks. We assess the damage and recommend appropriate treatment - sometimes including sanding and refinishing for severe cases.
              </p>
            </details>

            <details className="bg-white rounded-lg p-6 shadow-sm group">
              <summary className="font-bold text-lg text-gray-900 cursor-pointer flex items-center justify-between">
                <span>What payment methods do you accept?</span>
                <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-gray-700">
                We accept cash, check, and all major credit cards. Payment is collected after you're satisfied with the results - never before. We also offer financing options for larger jobs if needed.
              </p>
            </details>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-6">
              Still have questions? We're happy to answer them.
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 13. TRUST & TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            What Houston Pet Owners Say
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Real reviews from real customers who love their pets (and now love their homes again)
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Testimonial 1 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I was ready to replace all my carpet after my elderly dog started having accidents. Dirt Free saved me $6,000! The smell is completely gone. I can't believe it. Best money I've ever spent."
              </p>
              <p className="font-semibold text-gray-900">- Jennifer M.</p>
              <p className="text-sm text-gray-600">Katy, TX</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "We bought a house with severe cat urine throughout. Three other companies said it was impossible to fix. Dirt Free found hidden stains everywhere and eliminated ALL the odor. Our home is finally livable."
              </p>
              <p className="font-semibold text-gray-900">- Robert & Sarah T.</p>
              <p className="text-sm text-gray-600">Cypress, TX</p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Our puppy had accidents all over before we got him trained. I tried every product on Amazon. Nothing worked. Dirt Free came in, treated the whole living room, and the smell is gone. GONE! I'm amazed."
              </p>
              <p className="font-semibold text-gray-900">- Michelle K.</p>
              <p className="text-sm text-gray-600">Sugar Land, TX</p>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "My cat started marking after we moved. The bedroom smelled so bad we couldn't sleep in there. I was embarrassed to have anyone over. Dirt Free treated it and the odor is completely gone. I can finally have my bedroom back!"
              </p>
              <p className="font-semibold text-gray-900">- David L.</p>
              <p className="text-sm text-gray-600">The Woodlands, TX</p>
            </div>

            {/* Testimonial 5 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "The free test spot convinced me. They treated my worst area and the difference was immediate. I hired them on the spot for the whole house. Best decision ever. My house smells fresh again."
              </p>
              <p className="font-semibold text-gray-900">- Amanda P.</p>
              <p className="text-sm text-gray-600">Pearland, TX</p>
            </div>

            {/* Testimonial 6 */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I was skeptical about the guarantee because I've been burned by other companies. But Dirt Free delivered exactly what they promised. The odor is gone and my dogs are perfectly fine. Safe and effective!"
              </p>
              <p className="font-semibold text-gray-900">- Carlos R.</p>
              <p className="text-sm text-gray-600">Spring, TX</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join Our Happy Customers</h3>
            <p className="text-lg mb-6">
              35 years in business. Thousands of satisfied pet owners. Your home could be next.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Get Free Quote Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 14. SERVICE AREAS SECTION */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Serving Greater Houston Area
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional pet stain & odor removal throughout Houston and surrounding communities
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Houston</h3>
              <p className="text-sm text-gray-600">All neighborhoods</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Katy</h3>
              <p className="text-sm text-gray-600">Including Cinco Ranch</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sugar Land</h3>
              <p className="text-sm text-gray-600">And surrounding areas</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cypress</h3>
              <p className="text-sm text-gray-600">Fairfield & Bridgeland</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">The Woodlands</h3>
              <p className="text-sm text-gray-600">And Tomball</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Pearland</h3>
              <p className="text-sm text-gray-600">Entire Pearland area</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Spring</h3>
              <p className="text-sm text-gray-600">Including Klein</p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Home className="w-6 h-6 text-green-600" />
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
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>
        </div>
      </section>

      {/* 15. RELATED SERVICES SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Other Services You Might Need
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Complete cleaning solutions for pet owners
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/services/carpet-cleaning" className="group bg-slate-50 hover:bg-green-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-green-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Home className="w-6 h-6 text-blue-600 group-hover:text-green-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-green-700">Carpet Cleaning</h3>
              <p className="text-sm text-gray-600">
                Regular maintenance cleaning to keep your carpets fresh between pet treatments
              </p>
              <p className="text-sm font-semibold text-blue-600 group-hover:text-green-600 mt-3">Learn more →</p>
            </Link>

            <Link href="/services/upholstery" className="group bg-slate-50 hover:bg-green-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-green-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Package className="w-6 h-6 text-blue-600 group-hover:text-green-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-green-700">Upholstery Cleaning</h3>
              <p className="text-sm text-gray-600">
                Pet-safe cleaning for sofas, chairs, and furniture your pets love
              </p>
              <p className="text-sm font-semibold text-blue-600 group-hover:text-green-600 mt-3">Learn more →</p>
            </Link>

            <Link href="/services/tile-grout" className="group bg-slate-50 hover:bg-green-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-green-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Droplet className="w-6 h-6 text-blue-600 group-hover:text-green-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-green-700">Tile & Grout</h3>
              <p className="text-sm text-gray-600">
                Pet accidents on tile? We can clean and sanitize tile and grout too
              </p>
              <p className="text-sm font-semibold text-blue-600 group-hover:text-green-600 mt-3">Learn more →</p>
            </Link>

            <Link href="/services/water-damage" className="group bg-slate-50 hover:bg-green-50 rounded-xl p-6 transition-colors">
              <div className="w-12 h-12 bg-blue-100 group-hover:bg-green-100 rounded-full flex items-center justify-center mb-4 transition-colors">
                <Droplet className="w-6 h-6 text-blue-600 group-hover:text-green-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-green-700">Water Damage</h3>
              <p className="text-sm text-gray-600">
                Emergency restoration if pet damage has affected subfloors or walls
              </p>
              <p className="text-sm font-semibold text-blue-600 group-hover:text-green-600 mt-3">Learn more →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 16. PREVENTION & MAINTENANCE SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Helpful Tips for Pet Owners
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            How to handle future accidents and keep your home fresh
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Clock className="w-6 h-6 text-green-600" />
                Immediate Response Tips
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">1.</span>
                  <span><strong>Blot immediately</strong> - Use white towels to absorb as much liquid as possible. Don't rub!</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">2.</span>
                  <span><strong>Rinse with water</strong> - Pour plain water on the spot, then blot again. Repeat 2-3 times.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">3.</span>
                  <span><strong>Call us ASAP</strong> - Fresh accidents are much easier (and cheaper) to treat than old ones.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">4.</span>
                  <span><strong>Avoid home products</strong> - Many DIY solutions can actually set stains permanently.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <Shield className="w-6 h-6 text-green-600" />
                Long-Term Prevention
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Regular cleaning</strong> - Schedule professional carpet cleaning every 6-12 months</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Pet training</strong> - Invest in professional training to prevent accidents</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Vet checkups</strong> - Medical issues can cause accidents; keep pets healthy</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Area rugs</strong> - Use washable area rugs in high-risk zones</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Quick response</strong> - Keep our number handy for immediate treatment</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-8">
            <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">What NOT To Do</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">❌</span>
                <span className="text-gray-700">Don't use steam cleaners on pet stains (heat sets odor permanently)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">❌</span>
                <span className="text-gray-700">Don't use vinegar (it's an acid that can damage carpet)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">❌</span>
                <span className="text-gray-700">Don't use ammonia-based cleaners (smells like urine to pets)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-600 text-xl">❌</span>
                <span className="text-gray-700">Don't let accidents sit (the longer they sit, the worse they get)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. WHY CHOOSE US SECTION */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Why Pet Owners Choose Dirt Free
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            We're not just carpet cleaners - we're pet odor elimination specialists
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">35 Years of Experience</h3>
              <p className="text-gray-300">
                Since 1990, we've perfected pet odor elimination. We've seen every situation and know what works.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Pet-Loving Specialists</h3>
              <p className="text-gray-300">
                We're pet owners ourselves. We understand the love AND the frustration. No judgment, just solutions.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">TRUCK POWERED Equipment</h3>
              <p className="text-gray-300">
                Industrial diesel engines provide 10x the suction of portable units. We reach deep to eliminate odor sources.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Proprietary Treatment</h3>
              <p className="text-gray-300">
                Our pet odor neutralizer isn't available in stores. It's a professional-grade formula that actually works.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">100% Guarantee</h3>
              <p className="text-gray-300">
                We don't play games with our guarantee. If odor returns, we return - free. No questions asked.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                <ThumbsUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Honest Assessment</h3>
              <p className="text-gray-300">
                If carpet needs replacement, we'll tell you. We won't take your money for a job we can't fix.
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl text-gray-300 mb-6">
              The bottom line: <strong className="text-white">We eliminate pet odors permanently.</strong> That's what we do.
            </p>
          </div>
        </div>
      </section>

      {/* 18. FINAL CTA SECTION */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <PawPrint className="w-16 h-16 mx-auto mb-6" />

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Love Your Pet. Love Your Home.
          </h2>

          <p className="text-2xl md:text-3xl mb-8 text-green-100">
            You shouldn't have to choose between the two.
          </p>

          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Thousands of Houston pet owners have discovered they can have both: a beloved pet AND a fresh-smelling home. You're just one phone call away from joining them.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Here's What Happens Next:</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center font-bold mb-3">
                  1
                </div>
                <h4 className="font-bold mb-2">You Call Us</h4>
                <p className="text-sm text-green-100">
                  Quick consultation to understand your situation (5 minutes)
                </p>
              </div>
              <div>
                <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center font-bold mb-3">
                  2
                </div>
                <h4 className="font-bold mb-2">We Come Out</h4>
                <p className="text-sm text-green-100">
                  Free test treatment on your worst spot - see results before you pay
                </p>
              </div>
              <div>
                <div className="w-10 h-10 bg-white text-green-600 rounded-full flex items-center justify-center font-bold mb-3">
                  3
                </div>
                <h4 className="font-bold mb-2">Odor Gone</h4>
                <p className="text-sm text-green-100">
                  Complete odor elimination with 100% satisfaction guarantee
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-green-600 font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-5 rounded-xl text-xl transition-colors shadow-xl"
            >
              Get Free Quote Online
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>

          <p className="text-lg text-green-100 mb-2">
            ✨ <strong>Free test treatment</strong> - See results before you pay
          </p>
          <p className="text-lg text-green-100 mb-2">
            🐾 <strong>100% pet-safe</strong> - Your pets can stay home
          </p>
          <p className="text-lg text-green-100">
            ✅ <strong>Guaranteed odor elimination</strong> - Or we return free
          </p>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-sm text-green-100">
              Serving Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring, Tomball & Surrounding Areas Since 1990
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
