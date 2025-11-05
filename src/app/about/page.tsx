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
  Heart,
  TrendingUp,
  Clock,
  Users,
  Target,
  Zap,
  MapPin,
  Truck,
  Home,
  Building2,
  ThermometerSun,
  Wind,
  Package,
  PawPrint,
  CloudRain,
  Sofa,
  Wrench,
  Camera,
  Globe,
  Briefcase
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Dirt Free Carpet | Houston Cleaning Experts Since 1990',
  description: 'Family-owned Houston cleaning company since 1990. Chemical-free Super Water technology. TRUCK POWERED equipment. Serving Houston for 35+ years. Meet our team and learn our story.',
  keywords: 'about Dirt Free Carpet, Houston cleaning company, family owned cleaning, chemical-free cleaning Houston, Super Water technology, Houston carpet cleaning company history',
  openGraph: {
    title: 'About Dirt Free Carpet - Houston\'s Trusted Cleaning Experts',
    description: '35+ years of innovation, integrity, and exceptional service. Houston\'s family-owned cleaning company.',
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet",
            "image": "https://dirtfreecarpet.com/logo.png",
            "founder": {
              "@type": "Person",
              "name": "Aubrey Thoede"
            },
            "foundingDate": "1990",
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Houston",
              "addressRegion": "TX",
              "addressCountry": "US"
            },
            "areaServed": [
              "Houston", "Katy", "Cypress", "Sugar Land", "Pearland",
              "The Woodlands", "Spring", "Tomball", "Conroe", "Humble"
            ],
            "priceRange": "$$",
            "description": "Family-owned Houston cleaning company since 1990, featuring chemical-free Super Water technology and TRUCK POWERED equipment.",
            "slogan": "Houston's Trusted Cleaning Experts Since 1990"
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
                <Award className="w-4 h-4 text-yellow-300" />
                <span className="text-sm font-bold">Since 1990</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Houston's Trusted Cleaning Experts Since 1990
              </h1>

              <p className="text-xl md:text-2xl mb-6 text-blue-100 font-semibold">
                35+ Years of Innovation, Integrity, and Exceptional Service
              </p>

              <p className="text-lg mb-8 text-blue-50 leading-relaxed">
                We're Dirt Free Carpet - a family-owned Houston business that revolutionized the cleaning industry with our chemical-free technology and commitment to doing the right thing.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-xl"
                >
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-blue-900/50 backdrop-blur hover:bg-blue-900/70 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors border-2 border-white/30"
                >
                  <Phone className="w-5 h-5" />
                  (713) 730-2782
                </a>
              </div>

              <p className="mt-6 text-blue-100 font-semibold">
                Family-Owned • Houston-Based • Trusted by Thousands
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-100 to-white rounded-2xl shadow-2xl flex items-center justify-center border-4 border-white/50">
                <div className="text-center text-gray-600 p-8">
                  <Users className="w-32 h-32 mx-auto mb-4 text-blue-600" />
                  <p className="text-sm font-semibold">Hero Image: Owner/Team Photo</p>
                  <p className="text-xs">(Aubrey Thoede and team, company trucks, or facility)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <Clock className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Our Journey</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Our Story: From Standard to Revolutionary
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              How a Houston cleaning company became an industry innovator
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-12">
            {/* How It All Began - 1990 */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  1990
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">How It All Began</h3>
                  <div className="prose prose-lg max-w-none text-gray-700">
                    <p>
                      In 1990, Dirt Free Carpet was founded in Houston with a simple mission: provide honest, quality cleaning services to our neighbors. Like every other cleaning company at the time, we used the same equipment bought on the open market and the same chemical prespots and extractors as everyone else.
                    </p>
                    <p className="font-semibold text-gray-900">
                      We were good at what we did, but we were just like everyone else.
                    </p>
                    <p>
                      For nearly a decade, we built our reputation on reliability, fair pricing, and treating people right. We were a solid cleaning company serving Houston families and businesses. But our founder, Aubrey Thoede, knew there had to be a better way.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* The Turning Point - Late 1990s */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg text-center shadow-lg">
                  Late<br/>1990s
                </div>
                <div className="flex-1 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 border-2 border-orange-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">The Turning Point</h3>
                  <div className="prose prose-lg max-w-none text-gray-700">
                    <p>
                      As new technologies became available, Aubrey saw an opportunity to completely transform how cleaning services were delivered. The question that drove everything: <strong>"What if we could clean better than everyone else while using NO harsh chemicals?"</strong>
                    </p>
                    <p>
                      Most people in the industry thought it was impossible. Conventional wisdom said you needed harsh chemicals to get carpets and floors truly clean. But Aubrey didn't accept conventional wisdom.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* The Revolution - Super Water */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <div className="flex-1 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-300 relative">
                  <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    GAME CHANGER
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">The Revolution - "Super Water" Technology</h3>
                  <div className="prose prose-lg max-w-none text-gray-700">
                    <p>
                      After years of research and investment, we developed something unprecedented in the cleaning industry: <strong>altered molecular restructured water</strong> - what we call "Super Water."
                    </p>
                    <p className="text-xl font-bold text-purple-900">
                      This wasn't an incremental improvement. This was revolutionary.
                    </p>
                    <div className="bg-white rounded-lg p-6 my-6 border-2 border-purple-200">
                      <p className="font-bold text-gray-900 mb-3">Our Super Water technology:</p>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Cleans without any harsh chemicals or soaps</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Leaves zero chemical residue</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Is safe enough to drink (we've demonstrated it on TV!)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Outperforms traditional chemical cleaning</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>Is completely safe for families, pets, and the environment</span>
                        </li>
                      </ul>
                    </div>
                    <p className="text-lg font-bold text-purple-900">
                      We didn't just improve our cleaning - we reinvented it.
                    </p>
                    <p>
                      We even had our truck-mounted equipment custom-built specifically for our Super Water system. Nobody else has these machines because nobody else has our technology.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Growing Beyond Carpet - 2000s-Present */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 h-24 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg text-center shadow-lg">
                  2000s-<br/>Present
                </div>
                <div className="flex-1 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Growing Beyond Carpet</h3>
                  <div className="prose prose-lg max-w-none text-gray-700">
                    <p>
                      Once we perfected our carpet cleaning process, we applied the same innovative thinking to every surface:
                    </p>
                    <div className="grid md:grid-cols-2 gap-3 my-6">
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <Droplet className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold">Tile & grout cleaning</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold">Natural stone restoration</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <Sofa className="w-5 h-5 text-orange-600" />
                        <span className="font-semibold">Upholstery cleaning</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <Package className="w-5 h-5 text-red-600" />
                        <span className="font-semibold">Area rug care</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <PawPrint className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">Pet stain removal</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <CloudRain className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold">Water damage restoration</span>
                      </div>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-green-200">
                        <Wind className="w-5 h-5 text-gray-600" />
                        <span className="font-semibold">Air duct cleaning</span>
                      </div>
                    </div>
                    <p>
                      Each service got the same treatment: <strong>How can we do this better, safer, and more effectively than anyone else?</strong>
                    </p>
                    <p>
                      The result: We became known not just as carpet cleaners, but as Houston's complete home cleaning experts.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 35+ Years Later */}
            <div className="relative">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  Today
                </div>
                <div className="flex-1 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-300">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">35+ Years Later</h3>
                  <div className="prose prose-lg max-w-none text-gray-700">
                    <p>
                      Today, Dirt Free Carpet is the <strong>largest independently owned carpet cleaning business in Texas</strong>. We've cleaned thousands of Houston homes and businesses. We've won Nextdoor Neighborhood Favorite awards. We've earned trust from three generations of Houston families.
                    </p>
                    <p>
                      But we're still the same family-owned Houston business we started as. We still answer our own phones. We still treat every customer like a neighbor (because you are). We still innovate and push to be better.
                    </p>
                    <p className="text-xl font-bold text-blue-900">
                      We've grown, but we haven't changed what matters: integrity, innovation, and treating people right.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Why We Do This */}
          <div className="mt-16 bg-gray-900 text-white rounded-xl p-8 md:p-12 text-center">
            <Heart className="w-16 h-16 mx-auto mb-6 text-red-400" />
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Why We Do This</h3>
            <p className="text-lg md:text-xl leading-relaxed max-w-4xl mx-auto mb-6 text-gray-300">
              We love what we do. There's something deeply satisfying about walking into a home where the carpets are dingy, the tile is stained, the air quality is poor - and transforming it. Seeing a customer's face light up when they see the results never gets old.
            </p>
            <p className="text-xl font-bold text-blue-400 mb-4">
              We're not just cleaning surfaces. We're improving homes, health, and quality of life.
            </p>
            <p className="text-lg text-gray-300">
              That's what drives us every day.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VALUES SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Our Foundation</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              What We Stand For
            </h2>
          </div>

          {/* Mission */}
          <div className="bg-white rounded-xl p-8 md:p-12 mb-12 border-2 border-blue-200 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Mission</h3>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto text-center mb-6">
              To provide Houston families and businesses with the safest, most effective cleaning services available while treating every customer with integrity, respect, and exceptional care.
            </p>
            <p className="text-lg text-center font-bold text-blue-600">
              We're not just cleaning for today - we're building relationships that last decades.
            </p>
          </div>

          {/* Core Values */}
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Innovation */}
            <div className="bg-white rounded-xl p-8 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Innovation 🔬</h4>
              <p className="text-gray-700 mb-4 italic text-center">We don't accept "that's how it's always been done."</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• Developed chemical-free Super Water technology</li>
                <li>• Created patented natural stone restoration process</li>
                <li>• Continuously invest in better equipment and methods</li>
                <li>• Stay ahead of industry standards</li>
                <li>• Question everything, improve constantly</li>
              </ul>
              <div className="bg-purple-50 px-4 py-3 rounded-lg border border-purple-200">
                <p className="text-sm font-bold text-purple-900">Why It Matters: You get cutting-edge service, not outdated methods.</p>
              </div>
            </div>

            {/* Integrity */}
            <div className="bg-white rounded-xl p-8 border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Integrity 🤝</h4>
              <p className="text-gray-700 mb-4 italic text-center">We do the right thing, even when no one's watching.</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• Honest assessments (we don't upsell)</li>
                <li>• Transparent pricing (no hidden fees)</li>
                <li>• Keep our promises</li>
                <li>• Admit mistakes and make them right</li>
                <li>• Treat your home like our own</li>
              </ul>
              <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-200">
                <p className="text-sm font-bold text-blue-900">Why It Matters: You can trust us in your home and with your investment.</p>
              </div>
            </div>

            {/* Safety */}
            <div className="bg-white rounded-xl p-8 border-2 border-green-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Safety 🛡️</h4>
              <p className="text-gray-700 mb-4 italic text-center">Your family's health comes first.</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• Chemical-free cleaning (Super Water technology)</li>
                <li>• No toxic residues left behind</li>
                <li>• Safe for children, pets, and sensitive individuals</li>
                <li>• Proper training for all technicians</li>
                <li>• Insurance and certifications maintained</li>
              </ul>
              <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                <p className="text-sm font-bold text-green-900">Why It Matters: Clean shouldn't come with health risks.</p>
              </div>
            </div>

            {/* Excellence */}
            <div className="bg-white rounded-xl p-8 border-2 border-amber-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Excellence ⭐</h4>
              <p className="text-gray-700 mb-4 italic text-center">Good enough isn't good enough.</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• TRUCK POWERED equipment (not portable)</li>
                <li>• Professional-grade materials and processes</li>
                <li>• Continuous technician training</li>
                <li>• Quality control on every job</li>
                <li>• Stand behind our work with guarantees</li>
              </ul>
              <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                <p className="text-sm font-bold text-amber-900">Why It Matters: You get results that exceed expectations.</p>
              </div>
            </div>

            {/* Community */}
            <div className="bg-white rounded-xl p-8 border-2 border-red-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Home className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Community ❤️</h4>
              <p className="text-gray-700 mb-4 italic text-center">We're your neighbors, not a corporate chain.</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• Family-owned Houston business since 1990</li>
                <li>• Support local schools and organizations</li>
                <li>• Employ local Houston residents</li>
                <li>• Give back to the community that supports us</li>
                <li>• Build relationships, not just transactions</li>
              </ul>
              <div className="bg-red-50 px-4 py-3 rounded-lg border border-red-200">
                <p className="text-sm font-bold text-red-900">Why It Matters: Your money stays local and supports your community.</p>
              </div>
            </div>

            {/* Respect */}
            <div className="bg-white rounded-xl p-8 border-2 border-indigo-200 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Respect 🙏</h4>
              <p className="text-gray-700 mb-4 italic text-center">Every customer, every home, every job matters.</p>
              <ul className="space-y-2 text-gray-700 text-sm mb-4">
                <li>• Treat your home with care</li>
                <li>• Professional, uniformed technicians</li>
                <li>• Clear communication</li>
                <li>• Work around your schedule</li>
                <li>• Listen to your concerns and needs</li>
              </ul>
              <div className="bg-indigo-50 px-4 py-3 rounded-lg border border-indigo-200">
                <p className="text-sm font-bold text-indigo-900">Why It Matters: You're treated like the valued customer you are.</p>
              </div>
            </div>
          </div>

          {/* Bottom Line */}
          <div className="mt-12 text-center bg-white rounded-xl p-8 border-2 border-gray-200">
            <p className="text-xl font-bold text-gray-900">
              These aren't just words on a website. These are the principles we live by every single day.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHAT MAKES US DIFFERENT SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-bold text-gray-900">Our Advantage</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Why Choose Dirt Free Over Everyone Else?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Houston has hundreds of cleaning companies. Here's why we're different:
            </p>
          </div>

          {/* Differentiators */}
          <div className="space-y-12">
            {/* 1. Super Water Technology */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Droplet className="w-8 h-8 text-blue-600" />
                1. Chemical-Free "Super Water" Technology 💧
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-bold text-red-600 mb-3">Everyone Else:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>❌ Harsh chemical prespots</li>
                    <li>❌ Soap-based extractors</li>
                    <li>❌ Residue left behind</li>
                    <li>❌ Strong chemical smell</li>
                    <li>❌ Health concerns for sensitive individuals</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-green-600 mb-3">Dirt Free:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>✅ Altered molecular restructured water</li>
                    <li>✅ Zero harsh chemicals or soaps</li>
                    <li>✅ No residue whatsoever</li>
                    <li>✅ No chemical smell</li>
                    <li>✅ Safe enough to drink (proven on TV)</li>
                    <li>✅ Better cleaning results</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-blue-100 px-6 py-4 rounded-lg border border-blue-300">
                <p className="font-bold text-blue-900 text-lg">The Difference: We clean better while being safer. You don't have to compromise.</p>
              </div>
            </div>

            {/* 2. TRUCK POWERED Equipment */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Truck className="w-8 h-8 text-purple-600" />
                2. TRUCK POWERED Equipment 🚛
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-bold text-red-600 mb-3">Everyone Else:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>❌ Portable machines (limited power)</li>
                    <li>❌ Frequent tank emptying</li>
                    <li>❌ Weaker suction</li>
                    <li>❌ Longer drying times</li>
                    <li>❌ Consumer or light commercial grade</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-green-600 mb-3">Dirt Free:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>✅ Truck-mounted diesel systems</li>
                    <li>✅ Unlimited capacity (empties into truck)</li>
                    <li>✅ Industrial-strength suction (10x more powerful)</li>
                    <li>✅ Faster drying</li>
                    <li>✅ Professional-grade only</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-purple-100 px-6 py-4 rounded-lg border border-purple-300">
                <p className="font-bold text-purple-900 text-lg">The Difference: Superior results from superior equipment.</p>
              </div>
            </div>

            {/* 3. True Expertise */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Award className="w-8 h-8 text-green-600" />
                3. True Expertise, Not Just Cleaning 🎓
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-bold text-red-600 mb-3">Everyone Else:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>❌ Carpet cleaning company that "also does" tile, stone, upholstery</li>
                    <li>❌ One-size-fits-all approach</li>
                    <li>❌ Limited knowledge of different materials</li>
                    <li>❌ Generalist mindset</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-green-600 mb-3">Dirt Free:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>✅ Specialists in each service we offer</li>
                    <li>✅ Stone chemistry expertise (pH balance, sealing, restoration)</li>
                    <li>✅ Upholstery fabric knowledge</li>
                    <li>✅ Pet stain biochemistry</li>
                    <li>✅ Customized approach for each material</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 bg-green-100 px-6 py-4 rounded-lg border border-green-300">
                <p className="font-bold text-green-900 text-lg">The Difference: We're experts, not generalists. Each surface gets proper care.</p>
              </div>
            </div>

            {/* 4-8 condensed for space */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-amber-50 rounded-lg p-6 border-2 border-amber-200">
                <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Star className="w-6 h-6 text-amber-600" />
                  Patented Processes
                </h4>
                <p className="text-gray-700 mb-3">6-step natural stone restoration, proprietary DFC Seal, custom-built equipment, developed our own methods over 35 years.</p>
                <p className="font-bold text-amber-900">Our processes are unique and proven effective.</p>
              </div>

              <div className="bg-red-50 rounded-lg p-6 border-2 border-red-200">
                <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Home className="w-6 h-6 text-red-600" />
                  Family-Owned Houston Business
                </h4>
                <p className="text-gray-700 mb-3">Not a franchise chain. Local ownership, local accountability, money stays in Houston, same techs, real people answering phones.</p>
                <p className="font-bold text-red-900">Local accountability and genuine relationships.</p>
              </div>

              <div className="bg-indigo-50 rounded-lg p-6 border-2 border-indigo-200">
                <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Wrench className="w-6 h-6 text-indigo-600" />
                  Comprehensive Services
                </h4>
                <p className="text-gray-700 mb-3">One trusted company for everything. No need for multiple vendors. Single point of contact, coordinated scheduling, consistent quality.</p>
                <p className="font-bold text-indigo-900">One call does it all.</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-600" />
                  35+ Years Proves We're Doing It Right
                </h4>
                <p className="text-gray-700 mb-3">In business since 1990. Three generations of Houston customers. Proven methods, financial stability, long-term commitment.</p>
                <p className="font-bold text-blue-900">We'll be here tomorrow if you need us.</p>
              </div>
            </div>

            {/* Bottom Line */}
            <div className="bg-gray-900 text-white rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">The Bottom Line:</h3>
              <p className="text-lg leading-relaxed max-w-4xl mx-auto mb-6">
                You have choices. We know that. But when you choose Dirt Free, you're choosing: The safest cleaning technology in the industry • The most powerful professional equipment • Genuine expertise across all services • A family-owned Houston business with 35+ years of proven results • People who care about your home and your satisfaction
              </p>
              <p className="text-xl font-bold text-amber-400">
                We're not the cheapest (quality never is), but we're the best value for your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET THE TEAM SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full mb-4">
              <Users className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-gray-900">Our People</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              The People Behind Dirt Free
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-semibold">
              Real People, Real Expertise, Real Care
            </p>
            <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
              When you call Dirt Free, you're not getting a corporate call center or random subcontractors. You're getting trained, dedicated professionals who care about their work and your home.
            </p>
          </div>

          {/* Founder */}
          <div className="mb-16">
            <div className="bg-white rounded-xl p-8 md:p-12 shadow-xl border-2 border-indigo-200">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center border-4 border-white shadow-lg">
                    <div className="text-center p-6">
                      <Briefcase className="w-24 h-24 mx-auto mb-4 text-indigo-600" />
                      <p className="text-sm font-semibold text-gray-700">Founder Photo</p>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Aubrey Thoede</h3>
                  <p className="text-xl text-indigo-600 font-bold mb-6">Founder & Owner</p>

                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p className="font-bold text-xl text-gray-900">The Visionary Behind the Revolution</p>
                    <p>
                      Aubrey founded Dirt Free Carpet in 1990 with a commitment to integrity and quality service. Never satisfied with "good enough," he spent nearly a decade perfecting the Super Water technology that revolutionized our industry.
                    </p>

                    <div className="bg-indigo-50 rounded-lg p-6 border-2 border-indigo-200">
                      <p className="font-bold text-indigo-900 mb-3">Background:</p>
                      <ul className="space-y-2">
                        <li>✓ 35+ years in the cleaning industry</li>
                        <li>✓ Pioneered chemical-free cleaning technology</li>
                        <li>✓ Developed patented natural stone restoration process</li>
                        <li>✓ Houston resident and community member</li>
                        <li>✓ Built the largest independently owned cleaning business in Texas</li>
                      </ul>
                    </div>

                    <div className="bg-gray-100 rounded-lg p-6 border-l-4 border-indigo-600">
                      <p className="italic text-gray-700">
                        <span className="font-bold text-gray-900">Philosophy:</span> "I wanted to create something better than what existed. Not just for our business, but for our customers' health and safety. That drive to innovate and improve hasn't stopped in 35 years."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Technicians */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 shadow-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Professional Technicians 👷</h3>

              <div className="space-y-6">
                <div>
                  <p className="font-bold text-gray-900 mb-3">Who They Are:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Experienced cleaning professionals</li>
                    <li>• Background-checked and drug-tested</li>
                    <li>• Extensively trained in all our services</li>
                    <li>• Certified in specialty techniques</li>
                    <li>• Uniformed and professional</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-3">What They're Trained In:</p>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Super Water technology operation</li>
                    <li>• Carpet and upholstery cleaning techniques</li>
                    <li>• Natural stone identification and care</li>
                    <li>• Pet stain chemistry and removal</li>
                    <li>• Water damage restoration protocols</li>
                    <li>• Customer service and communication</li>
                    <li>• Respect for homes and property</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 shadow-lg">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Promise</h3>

              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Same professional service every time</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Respectful of your home and time</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Clear communication about the process</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Answer all your questions</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Clean up after themselves</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Leave your home better than they found it</span>
                </li>
              </ul>

              <div className="bg-green-50 px-4 py-3 rounded-lg border border-green-200">
                <p className="text-sm font-bold text-green-900">
                  Many of our technicians have been with us for years. When you see them, you're seeing people who've chosen to build their careers with us - that says something about how we treat our team.
                </p>
              </div>
            </div>
          </div>

          {/* Office Team */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200">
            <div className="flex items-center gap-4 mb-6">
              <Phone className="w-12 h-12 text-amber-600" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Office & Support Team 📞</h3>
                <p className="text-lg text-gray-700 font-semibold">The Voices You'll Hear</p>
              </div>
            </div>

            <p className="text-gray-700 mb-6">
              When you call <a href="tel:7137302782" className="font-bold text-blue-600 hover:underline">(713) 730-2782</a>, you talk to real people in our Houston office - not an answering service, not a call center. We answer questions, schedule services, and handle your needs personally.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-bold text-gray-900 mb-3">What They Do:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Schedule and coordinate services</li>
                  <li>• Answer your questions</li>
                  <li>• Provide estimates and information</li>
                  <li>• Follow up after service</li>
                  <li>• Handle any concerns immediately</li>
                  <li>• Support our field technicians</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6 border-2 border-amber-300">
                <p className="font-bold text-amber-900 mb-3">Our Commitment:</p>
                <p className="text-gray-700">
                  Friendly, helpful, knowledgeable service every time you contact us.
                </p>
              </div>
            </div>
          </div>

          {/* Why Our Team Matters */}
          <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-6">Why Our Team Matters</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-6">
              We're careful about who we hire because they represent us in your home. Every person on our team shares our values of integrity and excellence, treats your home with respect, takes pride in their work, wants you to be thrilled with the results, and understands they're not just cleaning - they're building relationships.
            </p>
            <p className="text-xl font-bold text-blue-400">
              When you choose Dirt Free, you're trusting us with your home. We take that seriously.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CERTIFICATIONS & CREDENTIALS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
              <Shield className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">Trust & Credentials</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Certifications, Credentials & Recognition
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Our credentials and recognition reflect 35+ years of excellence, innovation, and trust
            </p>
          </div>

          {/* Business Credentials */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Business Credentials & Standing</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200 text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Established 1990 🏢</h4>
                <p className="text-gray-700 mb-4">
                  35+ years in business serving Houston families and businesses
                </p>
                <p className="text-sm font-bold text-blue-900">
                  Financial stability and long-term commitment to our customers
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border-2 border-green-200 text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Licensed & Insured ✓</h4>
                <ul className="text-gray-700 text-sm space-y-2 mb-4">
                  <li>• Fully licensed in Texas</li>
                  <li>• General liability insurance</li>
                  <li>• Workers compensation</li>
                  <li>• Vehicle insurance</li>
                </ul>
                <p className="text-sm font-bold text-green-900">
                  Your property and our team are protected
                </p>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-8 border-2 border-amber-200 text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">BBB A+ Rating 🌟</h4>
                <p className="text-gray-700 mb-4">
                  Better Business Bureau accredited with A+ rating
                </p>
                <p className="text-sm font-bold text-amber-900">
                  Proven track record of ethical business practices
                </p>
              </div>
            </div>
          </div>

          {/* Industry Recognition */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Industry Recognition & Achievements</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200">
                <div className="flex items-center gap-4 mb-6">
                  <Star className="w-12 h-12 text-purple-600" />
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">Nextdoor Neighborhood Favorite</h4>
                    <p className="text-purple-600 font-bold">2022 Winner 🏆</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Voted by real Houston neighbors as their favorite cleaning service. This award is based on genuine customer recommendations and reviews from people in our community.
                </p>
                <div className="bg-purple-100 px-4 py-3 rounded-lg border border-purple-300">
                  <p className="text-sm font-bold text-purple-900">
                    This is peer recognition - your neighbors trust us, and that means everything.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-8 border-2 border-indigo-200">
                <div className="flex items-center gap-4 mb-6">
                  <TrendingUp className="w-12 h-12 text-indigo-600" />
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900">Largest Independent in Texas</h4>
                    <p className="text-indigo-600 font-bold">Industry Leader 📈</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  We're the largest independently owned carpet and surface cleaning business in Texas - not a franchise, not a chain. We achieved this through quality service and customer loyalty.
                </p>
                <div className="bg-indigo-100 px-4 py-3 rounded-lg border border-indigo-300">
                  <p className="text-sm font-bold text-indigo-900">
                    Our size gives us resources and stability while maintaining local ownership and accountability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Patents & Innovation */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Proprietary Technology & Patents</h3>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 md:p-12 border-2 border-blue-300">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Sparkles className="w-10 h-10 text-purple-600" />
                    <h4 className="text-2xl font-bold text-gray-900">Super Water Technology</h4>
                  </div>
                  <p className="text-gray-700 mb-4">
                    Our proprietary altered molecular restructured water system is unique to Dirt Free Carpet. After years of research and development, we created a cleaning solution that outperforms chemical cleaners while being completely safe.
                  </p>
                  <div className="bg-white rounded-lg p-4 border-2 border-purple-200">
                    <p className="text-sm font-bold text-purple-900">
                      Nobody else has this technology because we developed it in-house over nearly a decade.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Wrench className="w-10 h-10 text-blue-600" />
                    <h4 className="text-2xl font-bold text-gray-900">Patented Processes</h4>
                  </div>
                  <ul className="space-y-3 text-gray-700 mb-4">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>6-Step Natural Stone Restoration:</strong> Patented process for marble, granite, travertine</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>DFC Seal Technology:</strong> Proprietary sealing system for long-lasting protection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Custom Equipment:</strong> Truck-mounted systems built specifically for our processes</span>
                    </li>
                  </ul>
                  <div className="bg-white rounded-lg p-4 border-2 border-blue-200">
                    <p className="text-sm font-bold text-blue-900">
                      These aren't off-the-shelf solutions - they're methods we developed and perfected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ongoing Education & Training */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Ongoing Education & Professional Development</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Industry Training 📚</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Our technicians receive continuous training on the latest techniques, equipment, and industry best practices.
                </p>
                <p className="text-xs font-bold text-green-900">
                  We invest in our team's knowledge
                </p>
              </div>

              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Camera className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Quality Assurance 🔍</h4>
                <p className="text-gray-700 text-sm mb-3">
                  Every job undergoes quality control checks. We document before/after results and verify customer satisfaction.
                </p>
                <p className="text-xs font-bold text-blue-900">
                  Consistent excellence, every time
                </p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">Innovation Research 🔬</h4>
                <p className="text-gray-700 text-sm mb-3">
                  We continuously research new technologies, methods, and materials to stay ahead of the industry.
                </p>
                <p className="text-xs font-bold text-purple-900">
                  Never stop improving
                </p>
              </div>
            </div>
          </div>

          {/* Health & Safety Compliance */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Health & Safety Compliance</h3>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Heart className="w-6 h-6 text-red-600" />
                    Customer Safety
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Chemical-free cleaning (no toxic exposure)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Safe for children, pets, and sensitive individuals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>No harmful residues left behind</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Improved indoor air quality</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-blue-600" />
                    Workplace Safety
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>OSHA compliance for all operations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Safety training for all technicians</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Proper equipment maintenance and inspection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Workers compensation coverage</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Community Involvement */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Community Involvement & Responsibility</h3>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 md:p-12 border-2 border-amber-200">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Home className="w-10 h-10 text-amber-600" />
                    <h4 className="text-2xl font-bold text-gray-900">Proud Houston Community Member</h4>
                  </div>
                  <p className="text-gray-700 mb-6">
                    As a family-owned Houston business, we believe in giving back to the community that has supported us for 35+ years.
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Support local schools and youth programs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Sponsor community events and organizations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Employ local Houston residents</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Environmentally responsible practices</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Special services for seniors and veterans</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-8 border-2 border-amber-300">
                  <Globe className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                  <h5 className="text-xl font-bold text-gray-900 mb-4 text-center">Our Commitment</h5>
                  <p className="text-gray-700 text-center mb-4">
                    We're not just a business in Houston - we're part of Houston. Your success is our success. Your community is our community.
                  </p>
                  <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-300">
                    <p className="text-sm font-bold text-amber-900 text-center">
                      When you choose a local business like Dirt Free, you're investing in your community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Summary */}
          <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 text-center">
            <Shield className="w-16 h-16 mx-auto mb-6 text-green-400" />
            <h3 className="text-2xl font-bold mb-4">Credentials You Can Trust</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto">
              Our certifications, credentials, and recognition aren't just badges on a wall. They represent 35+ years of integrity, innovation, and commitment to excellence. They're proof that we do what we say and deliver what we promise.
            </p>
          </div>
        </div>
      </section>

      {/* 7. OUR TECHNOLOGY SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
              <Zap className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-gray-900">Innovation & Technology</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              The Technology That Sets Us Apart
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Proprietary systems developed over 35+ years of innovation and refinement
            </p>
          </div>

          {/* Super Water Technology - Detailed */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-xl p-8 md:p-12 shadow-2xl">
              <div className="text-center mb-8">
                <Droplet className="w-20 h-20 mx-auto mb-6 text-cyan-200" />
                <h3 className="text-3xl md:text-4xl font-bold mb-4">Super Water Technology™ 💧</h3>
                <p className="text-xl text-blue-100 font-semibold">
                  The Revolutionary Cleaning System That Changed Everything
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 backdrop-blur rounded-lg p-6 border border-white/20">
                  <h4 className="text-xl font-bold mb-4 text-cyan-100">What Is It?</h4>
                  <p className="text-blue-50 mb-4">
                    Super Water is <strong>altered molecular restructured water</strong> - regular water that's been molecularly altered to change its cleaning properties. It's not "water plus chemicals." It's chemically pure H₂O that's been restructured at the molecular level.
                  </p>
                  <ul className="space-y-2 text-blue-50">
                    <li>• Molecularly restructured H₂O</li>
                    <li>• No chemicals or soaps added</li>
                    <li>• Modified pH and surface tension</li>
                    <li>• Enhanced cleaning capability</li>
                    <li>• 100% safe and non-toxic</li>
                  </ul>
                </div>

                <div className="bg-white/10 backdrop-blur rounded-lg p-6 border border-white/20">
                  <h4 className="text-xl font-bold mb-4 text-cyan-100">How It Works</h4>
                  <p className="text-blue-50 mb-4">
                    Traditional cleaning relies on harsh chemicals to break down dirt and oils. Super Water achieves the same results through molecular restructuring that changes how water interacts with soil and contaminants.
                  </p>
                  <ul className="space-y-2 text-blue-50">
                    <li>• Penetrates deeper than soap-based cleaners</li>
                    <li>• Lifts dirt without chemical bonds</li>
                    <li>• No residue left behind</li>
                    <li>• Rinses completely clean</li>
                    <li>• Actually SAFER than tap water</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 bg-cyan-900/50 backdrop-blur rounded-lg p-6 border-2 border-cyan-400">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-8 h-8 text-yellow-300 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-white text-lg mb-2">The Truth About "Chemical-Free"</p>
                    <p className="text-cyan-100">
                      We've demonstrated our Super Water on TV - literally drinking it - to prove it's genuinely chemical-free. No marketing gimmicks. No "natural" chemicals that are still harsh. It's water that's been molecularly altered to clean better than chemicals, with ZERO toxicity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Custom-Built Equipment */}
          <div className="mb-12">
            <div className="bg-white rounded-xl p-8 md:p-12 shadow-xl border-2 border-purple-200">
              <div className="text-center mb-8">
                <Truck className="w-20 h-20 mx-auto mb-6 text-purple-600" />
                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Custom-Built TRUCK POWERED Equipment 🚛</h3>
                <p className="text-xl text-gray-700 font-semibold">
                  $100,000+ Investment Per Truck
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Why Custom-Built?</h4>
                  <p className="text-gray-700 text-sm mb-3">
                    Our Super Water technology requires specialized equipment that doesn't exist on the commercial market. Every truck-mounted system is custom-built to our exact specifications.
                  </p>
                  <p className="text-xs font-bold text-purple-900">
                    You can't buy what we use because we designed it ourselves
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">The Power Difference</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Diesel-powered systems</li>
                    <li>• 10x more suction than portables</li>
                    <li>• Unlimited water capacity</li>
                    <li>• Higher heat for better cleaning</li>
                    <li>• Faster drying times</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Professional Grade</h4>
                  <p className="text-gray-700 text-sm mb-3">
                    Each truck represents over $100,000 in equipment investment - not counting the vehicle itself. This is true professional-grade equipment.
                  </p>
                  <p className="text-xs font-bold text-green-900">
                    We use the best because you deserve the best results
                  </p>
                </div>
              </div>

              <div className="bg-gray-900 text-white rounded-lg p-6">
                <p className="text-lg font-bold mb-3">The Result:</p>
                <p className="text-gray-300">
                  Our truck-mounted systems extract more water, remove more soil, and leave surfaces cleaner and drier than any portable unit or consumer-grade equipment. The difference is dramatic and visible.
                </p>
              </div>
            </div>
          </div>

          {/* DFC Seal Technology */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Shield className="w-12 h-12 text-amber-600" />
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">DFC Seal Technology™</h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    Our proprietary sealing system for tile, grout, and natural stone provides long-lasting protection that outperforms off-the-shelf sealers.
                  </p>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Deeper penetration:</strong> Bonds at a molecular level</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Longer protection:</strong> Lasts years, not months</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Breathable formula:</strong> Doesn't trap moisture</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Stain resistance:</strong> Repels spills and soils</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-8 border-2 border-amber-300">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Why It Matters</h4>
                  <p className="text-gray-700 mb-6">
                    Most sealers fail because they sit on the surface instead of penetrating. Our DFC Seal bonds with the material itself, creating protection from within.
                  </p>
                  <div className="bg-amber-50 px-4 py-3 rounded-lg border border-amber-300">
                    <p className="text-sm font-bold text-amber-900">
                      Developed specifically for Houston's climate and water conditions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6-Step Stone Restoration Process */}
          <div className="mb-12">
            <div className="bg-white rounded-xl p-8 md:p-12 shadow-xl border-2 border-indigo-200">
              <div className="text-center mb-8">
                <Sparkles className="w-20 h-20 mx-auto mb-6 text-indigo-600" />
                <h3 className="text-3xl font-bold mb-4 text-gray-900">Patented 6-Step Natural Stone Restoration</h3>
                <p className="text-lg text-gray-700">
                  Our proprietary process for marble, granite, travertine, and other natural stones
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { step: 1, title: "Deep Cleaning", desc: "Remove all dirt, oils, and contaminants using Super Water technology", icon: <Droplet className="w-6 h-6" /> },
                  { step: 2, title: "Etching Repair", desc: "Address acid damage and surface imperfections", icon: <Wrench className="w-6 h-6" /> },
                  { step: 3, title: "Honing", desc: "Remove scratches and smooth the surface to desired finish", icon: <ThermometerSun className="w-6 h-6" /> },
                  { step: 4, title: "Polishing", desc: "Restore natural shine using diamond polishing pads", icon: <Sparkles className="w-6 h-6" /> },
                  { step: 5, title: "Sealing", desc: "Apply DFC Seal for long-lasting protection", icon: <Shield className="w-6 h-6" /> },
                  { step: 6, title: "Final Buffing", desc: "Enhance luster and ensure even finish", icon: <Star className="w-6 h-6" /> },
                ].map((item) => (
                  <div key={item.step} className="bg-indigo-50 rounded-lg p-6 border-2 border-indigo-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                        {item.step}
                      </div>
                      <div className="text-indigo-600">{item.icon}</div>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-gray-700 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-indigo-600 text-white rounded-lg p-6 text-center">
                <p className="text-lg font-bold mb-2">Patented Process</p>
                <p className="text-indigo-100">
                  This exact 6-step process is proprietary to Dirt Free Carpet. We developed it through years of research and testing to achieve results that standard stone cleaning can't match.
                </p>
              </div>
            </div>
          </div>

          {/* Advanced Diagnostic Tools */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Advanced Diagnostic & Quality Control Tools</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200 text-center">
                <Camera className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                <h4 className="font-bold text-gray-900 mb-2">Before/After Documentation</h4>
                <p className="text-gray-700 text-sm">High-resolution photos to track results</p>
              </div>

              <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200 text-center">
                <ThermometerSun className="w-12 h-12 mx-auto mb-4 text-green-600" />
                <h4 className="font-bold text-gray-900 mb-2">Temperature Monitoring</h4>
                <p className="text-gray-700 text-sm">Optimal heat for each surface type</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200 text-center">
                <Droplet className="w-12 h-12 mx-auto mb-4 text-purple-600" />
                <h4 className="font-bold text-gray-900 mb-2">Moisture Detection</h4>
                <p className="text-gray-700 text-sm">Ensure proper drying and prevent issues</p>
              </div>

              <div className="bg-amber-50 rounded-lg p-6 border-2 border-amber-200 text-center">
                <Target className="w-12 h-12 mx-auto mb-4 text-amber-600" />
                <h4 className="font-bold text-gray-900 mb-2">pH Testing</h4>
                <p className="text-gray-700 text-sm">Verify neutrality and safety</p>
              </div>
            </div>
          </div>

          {/* Continuous Innovation */}
          <div className="bg-gray-900 text-white rounded-xl p-8 md:p-12 text-center">
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Continuous Innovation 🚀</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-6">
              We didn't develop Super Water technology and then stop innovating. We're constantly researching, testing, and refining our processes. What you get today is better than what we offered last year, and what we'll offer next year will be even better.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Research & Development</p>
                <p className="text-blue-200 text-sm">Ongoing investment in new technologies</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Equipment Evolution</p>
                <p className="text-blue-200 text-sm">Continuous improvement of our systems</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Process Refinement</p>
                <p className="text-blue-200 text-sm">Always finding better ways to serve you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SERVICE AREA & REACH SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Where We Serve</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Proudly Serving Greater Houston
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Local expertise with the reach to serve all of Houston and beyond
            </p>
          </div>

          {/* Houston Map Placeholder */}
          <div className="mb-12">
            <div className="aspect-[16/9] bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl flex items-center justify-center border-4 border-blue-200 shadow-xl">
              <div className="text-center p-8">
                <MapPin className="w-32 h-32 mx-auto mb-4 text-blue-600" />
                <p className="text-xl font-bold text-gray-900 mb-2">Houston Metro Service Area Map</p>
                <p className="text-sm text-gray-600">(Interactive map showing coverage across Greater Houston)</p>
              </div>
            </div>
          </div>

          {/* Primary Service Areas */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Primary Service Areas</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'Houston', 'Katy', 'Sugar Land', 'Cypress',
                'The Woodlands', 'Pearland', 'Spring', 'Tomball',
                'Humble', 'Conroe', 'Richmond', 'Fulshear',
                'Missouri City', 'Stafford', 'Friendswood', 'League City'
              ].map((city) => (
                <Link
                  key={city}
                  href={`/service-areas/${city.toLowerCase().replace(' ', '-')}`}
                  className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 rounded-lg p-4 border-2 border-blue-200 hover:border-blue-400 transition-all group"
                >
                  <MapPin className="w-5 h-5 text-blue-600 group-hover:text-blue-700" />
                  <span className="font-semibold text-gray-900">{city}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Beyond Houston */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 md:p-12 border-2 border-purple-200">
              <div className="text-center mb-8">
                <Globe className="w-16 h-16 mx-auto mb-4 text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Beyond Houston</h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                  While Houston is our home base, we also serve other Texas cities for specialized services
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 border-2 border-purple-200 text-center">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Corpus Christi</h4>
                  <p className="text-gray-700 text-sm mb-3">Available for specialized stone restoration projects</p>
                  <MapPin className="w-8 h-8 mx-auto text-purple-600" />
                </div>

                <div className="bg-white rounded-lg p-6 border-2 border-purple-200 text-center">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Austin</h4>
                  <p className="text-gray-700 text-sm mb-3">Select services available upon request</p>
                  <MapPin className="w-8 h-8 mx-auto text-purple-600" />
                </div>

                <div className="bg-white rounded-lg p-6 border-2 border-purple-200 text-center">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">San Antonio</h4>
                  <p className="text-gray-700 text-sm mb-3">Major restoration projects considered</p>
                  <MapPin className="w-8 h-8 mx-auto text-purple-600" />
                </div>
              </div>

              <div className="mt-6 bg-purple-100 px-6 py-4 rounded-lg border border-purple-300 text-center">
                <p className="font-bold text-purple-900">
                  Contact us about services outside Greater Houston - we'll let you know if we can help!
                </p>
              </div>
            </div>
          </div>

          {/* Local Accountability */}
          <div className="mb-12">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
                <Home className="w-12 h-12 text-blue-600 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Local Accountability Matters</h3>
                <p className="text-gray-700 mb-6">
                  We're not a national franchise with anonymous corporate owners. We live in Houston, work in Houston, and are accountable to the Houston community.
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>You can find us - we're not disappearing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Your neighbors know us and can vouch for us</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Our reputation is built right here in Houston</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>We answer to this community</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-8 border-2 border-green-200">
                <MapPin className="w-12 h-12 text-green-600 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Houston-Specific Expertise</h3>
                <p className="text-gray-700 mb-6">
                  35+ years serving Houston means we understand this city's unique challenges:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Houston's humidity:</strong> We know how to dry properly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Hard water issues:</strong> Our systems handle mineral buildup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Clay soil tracking:</strong> Specialized approach for Houston dirt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Flood considerations:</strong> Water damage restoration experience</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Response Time */}
          <div className="bg-gray-900 text-white rounded-xl p-8 text-center">
            <Clock className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h3 className="text-2xl font-bold mb-4">Fast Response Throughout Houston</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-6">
              With our Houston-based operation and fleet of service vehicles, we can typically schedule service within days, not weeks. Emergency water damage services available 24/7.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Regular Services</p>
                <p className="text-blue-200 text-sm">Typically within 3-5 business days</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Priority Scheduling</p>
                <p className="text-blue-200 text-sm">Often same-week availability</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                <p className="font-bold text-white mb-2">Emergency Services</p>
                <p className="text-blue-200 text-sm">24/7 water damage response</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. AWARDS & RECOGNITION SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
              <Award className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-bold text-gray-900">Recognition & Awards</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Recognized for Excellence
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Awards and recognition earned through decades of exceptional service
            </p>
          </div>

          {/* Major Awards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Nextdoor Favorite */}
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-xl border-2 border-purple-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center">
                  <Star className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Nextdoor Neighborhood Favorite</h3>
                  <p className="text-purple-600 font-bold text-lg">2022 Winner</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Voted by Houston neighbors as their favorite carpet cleaning service. This award is based on genuine recommendations and reviews from real people in our community - not paid advertising or marketing.
              </p>
              <div className="bg-purple-50 px-4 py-3 rounded-lg border border-purple-300">
                <p className="text-sm font-bold text-purple-900">
                  This is the recognition we're most proud of - trusted by our neighbors.
                </p>
              </div>
            </div>

            {/* BBB A+ */}
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-xl border-2 border-blue-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">BBB A+ Rating</h3>
                  <p className="text-blue-600 font-bold text-lg">Accredited Business</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Better Business Bureau accreditation with A+ rating reflects our commitment to ethical business practices, customer satisfaction, and integrity in all dealings.
              </p>
              <div className="bg-blue-50 px-4 py-3 rounded-lg border border-blue-300">
                <p className="text-sm font-bold text-blue-900">
                  Maintained consistently for years - a testament to doing business the right way.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Recognition */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Additional Recognition & Achievements</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 border-2 border-amber-200 shadow-lg">
                <TrendingUp className="w-12 h-12 text-amber-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">35+ Years of Five-Star Reviews</h4>
                <p className="text-gray-700 text-sm">
                  Thousands of satisfied customers over three decades, with consistently excellent reviews across all platforms.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 border-2 border-green-200 shadow-lg">
                <Award className="w-12 h-12 text-green-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">Industry Recognition</h4>
                <p className="text-gray-700 text-sm">
                  Largest independently owned carpet & surface cleaning business in Texas - achieved through service excellence.
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 border-2 border-blue-200 shadow-lg">
                <Users className="w-12 h-12 text-blue-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-3">Community Recognition</h4>
                <p className="text-gray-700 text-sm">
                  Trusted by Houston schools, businesses, and organizations. Known throughout the community for reliability and quality.
                </p>
              </div>
            </div>
          </div>

          {/* Media Features */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-8 border-2 border-indigo-200">
            <div className="text-center mb-8">
              <Camera className="w-16 h-16 mx-auto mb-4 text-indigo-600" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Media Features & Demonstrations</h3>
              <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                We've been featured in local media demonstrating our Super Water technology
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <p className="text-gray-700 text-center mb-4">
                Our founder, Aubrey Thoede, has demonstrated our chemical-free Super Water technology on Houston TV - even drinking it on camera to prove its safety. No gimmicks, no tricks - just proof of our revolutionary approach to cleaning.
              </p>
              <div className="bg-indigo-50 px-4 py-3 rounded-lg border border-indigo-300">
                <p className="text-sm font-bold text-indigo-900 text-center">
                  When you say your cleaning solution is safe enough to drink, you better be willing to prove it. We did.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. WHY HOUSTON TRUSTS US SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-100 px-4 py-2 rounded-full mb-4">
              <Heart className="w-4 h-4 text-red-600" />
              <span className="text-sm font-bold text-gray-900">Trust & Relationships</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Why Houston Trusts Us
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Three generations of Houston families have trusted us with their homes
            </p>
          </div>

          {/* Three Generations */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-8 md:p-12 border-2 border-red-200">
              <div className="text-center mb-8">
                <Users className="w-20 h-20 mx-auto mb-6 text-red-600" />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Three Generations of Houston Trust</h3>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                  Parents who used us in the 1990s now call us for their adult children's homes. Grandparents who first hired us 35 years ago are now referring their grandchildren to us.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <p className="text-lg text-gray-700 italic text-center">
                  "That kind of multi-generational trust isn't bought with advertising. It's earned through decades of doing the right thing, every single time."
                </p>
              </div>
            </div>
          </div>

          {/* The Numbers */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">The Numbers Tell the Story</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200 text-center">
                <p className="text-4xl font-bold text-blue-600 mb-2">35+</p>
                <p className="text-gray-900 font-bold">Years Serving Houston</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200 text-center">
                <p className="text-4xl font-bold text-green-600 mb-2">1000s</p>
                <p className="text-gray-900 font-bold">Satisfied Customers</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200 text-center">
                <p className="text-4xl font-bold text-purple-600 mb-2">A+</p>
                <p className="text-gray-900 font-bold">BBB Rating</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200 text-center">
                <p className="text-4xl font-bold text-amber-600 mb-2">#1</p>
                <p className="text-gray-900 font-bold">Largest Independent in TX</p>
              </div>
            </div>
          </div>

          {/* What Makes People Trust Us */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">What Makes People Trust Us</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We Show Up When We Say We Will</h4>
                    <p className="text-gray-700 text-sm">
                      No "sometime between 8am and 5pm." We give you a real time window and we honor it.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-green-50 rounded-lg p-6 border-2 border-green-200">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We Do What We Promise</h4>
                    <p className="text-gray-700 text-sm">
                      If we say we'll call you back, we call you back. If we commit to a result, we deliver it.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We're Honest About What We Can Do</h4>
                    <p className="text-gray-700 text-sm">
                      If we can't fix something, we tell you upfront. No false promises or overselling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-amber-50 rounded-lg p-6 border-2 border-amber-200">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We Treat Your Home Like Our Own</h4>
                    <p className="text-gray-700 text-sm">
                      Shoe covers, drop cloths, careful navigation. We respect that this is your home.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-red-50 rounded-lg p-6 border-2 border-red-200">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We Make Things Right</h4>
                    <p className="text-gray-700 text-sm">
                      If something isn't perfect, we come back and fix it. No argument, no hassle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-indigo-50 rounded-lg p-6 border-2 border-indigo-200">
                  <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">We Answer Our Phones</h4>
                    <p className="text-gray-700 text-sm">
                      Real people in our Houston office, not a call center. We're here when you need us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Trust Test */}
          <div className="bg-gray-900 text-white rounded-xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">The Trust Test</h3>
            <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-8 text-center">
              Ask yourself these questions when choosing a cleaning company:
            </p>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <p className="font-bold text-white mb-2">❓ Will they still be in business next year if you need them?</p>
                <p className="text-blue-200 text-sm">We've been here 35+ years. We'll be here tomorrow.</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <p className="font-bold text-white mb-2">❓ Can you find real reviews from real neighbors?</p>
                <p className="text-blue-200 text-sm">Check Nextdoor, Google, and Facebook. Real people vouch for us.</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <p className="font-bold text-white mb-2">❓ Do they have an actual office and facility you can visit?</p>
                <p className="text-blue-200 text-sm">We're in Houston. You can find us. We're not hiding.</p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-6">
                <p className="font-bold text-white mb-2">❓ Are they using safe, proven methods?</p>
                <p className="text-blue-200 text-sm">Our Super Water technology is demonstrably safe and effective.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. OUR COMMITMENT TO YOU SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <Shield className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Our Promise</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Our Commitment to You
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              What you can expect when you choose Dirt Free Carpet
            </p>
          </div>

          {/* Commitment Blocks */}
          <div className="space-y-8 mb-12">
            {/* Before Service */}
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-xl border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Clock className="w-8 h-8 text-blue-600" />
                Before Service
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Clear, upfront pricing with no hidden fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Honest assessment of what we can achieve</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Detailed explanation of our process</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Answer all your questions patiently</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Confirmation call before arrival</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Arrive in the scheduled time window</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* During Service */}
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-xl border-2 border-purple-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Wrench className="w-8 h-8 text-purple-600" />
                During Service
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Professional, uniformed technicians</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Respect for your home and belongings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Clear communication about the work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Use of protective equipment (shoe covers, etc.)</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Chemical-free Super Water technology</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">State-of-the-art truck-mounted equipment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Thorough, meticulous work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Complete cleanup before we leave</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* After Service */}
            <div className="bg-white rounded-xl p-8 md:p-10 shadow-xl border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Star className="w-8 h-8 text-green-600" />
                After Service
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Walk-through to ensure your satisfaction</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Care instructions for maintaining results</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Follow-up contact to check satisfaction</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Available for any questions or concerns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Return if needed to address any issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Long-term support and advice</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Always */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 md:p-10 border-2 border-amber-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Heart className="w-8 h-8 text-amber-600" />
                Always
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Integrity</h4>
                  <p className="text-gray-700 text-sm">Honest, ethical, and transparent in everything we do</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Respect</h4>
                  <p className="text-gray-700 text-sm">Treat you, your home, and your time with complete respect</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Excellence</h4>
                  <p className="text-gray-700 text-sm">Strive for the highest quality in every aspect of service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Satisfaction Guarantee */}
          <div className="bg-gray-900 text-white rounded-xl p-8 md:p-12 text-center">
            <Shield className="w-20 h-20 mx-auto mb-6 text-green-400" />
            <h3 className="text-2xl md:text-3xl font-bold mb-6">Our Satisfaction Guarantee</h3>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-6">
              If you're not completely satisfied with our service, we'll return and make it right at no additional charge. If we still can't make you happy, we'll refund your money.
            </p>
            <p className="text-lg font-bold text-blue-400">
              That's how confident we are in our work. That's how much we value your trust.
            </p>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Experience the Dirt Free Difference?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8">
              Join thousands of Houston families who trust us with their homes
            </p>
          </div>

          {/* CTAs */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
            <Link
              href="/quote"
              className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Mail className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Get Free Quote</h3>
              <p className="text-sm text-gray-600">No obligation estimate for your service</p>
            </Link>

            <a
              href="tel:7137302782"
              className="bg-green-600 hover:bg-green-700 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Phone className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">(713) 730-2782</h3>
              <p className="text-sm text-green-100">Call us now - real people answer</p>
            </a>

            <Link
              href="/contact"
              className="bg-blue-900/50 backdrop-blur hover:bg-blue-900/70 border-2 border-white/30 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Mail className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Send Message</h3>
              <p className="text-sm text-blue-100">Email us your questions</p>
            </Link>
          </div>

          {/* Services Quick Links */}
          <div className="border-t-2 border-white/20 pt-12 mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">Our Services</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                { name: 'Carpet Cleaning', href: '/services/carpet-cleaning' },
                { name: 'Tile & Grout', href: '/services/tile-grout' },
                { name: 'Natural Stone', href: '/services/natural-stone-cleaning' },
                { name: 'Upholstery', href: '/services/upholstery-cleaning' },
                { name: 'Pet Stain Removal', href: '/services/pet-stain-removal' },
                { name: 'Water Damage', href: '/services/water-damage-restoration' },
                { name: 'Air Duct Cleaning', href: '/services/air-duct' },
                { name: 'Area Rugs', href: '/services/area-rug-cleaning' },
              ].map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="bg-white/10 backdrop-blur hover:bg-white/20 rounded-lg px-4 py-3 text-center text-sm font-semibold transition-all border border-white/20"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Final Message */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-2 border-white/30">
              <p className="text-lg md:text-xl mb-6 leading-relaxed">
                For 35+ years, we've been Houston's trusted choice for chemical-free cleaning. We'd be honored to serve your home too.
              </p>
              <p className="text-2xl font-bold text-yellow-300">
                Welcome to the Dirt Free family.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
