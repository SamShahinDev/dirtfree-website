import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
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
  HelpCircle,
  Send,
  ArrowRight,
  BadgeCheck,
  Zap,
  DollarSign,
  Store,
  Landmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Metadata } from 'next';
import FaqAccordion from './FaqAccordion';

export const metadata: Metadata = {
  title: 'Tomball TX Carpet Cleaning | Tomball ISD Trusted | Dirt Free Carpet',
  description: '45-min response to Tomball. Same-day service. 165+ Tomball customers. Chemical-free safe for families. Character home care. Serving Old Town Tomball, Rosehill, all Tomball. Call (713) 730-2782',
  keywords: 'Tomball TX carpet cleaning, carpet cleaning Tomball Texas, Rosehill carpet cleaning, Old Town Tomball carpet cleaning, Tomball ISD carpet cleaning, pet stain removal Tomball, tile cleaning Tomball TX, 77375 carpet cleaning, 77377 carpet cleaning, 77382 carpet cleaning',
  openGraph: {
    title: 'Tomball TX Carpet Cleaning - Small-Town Service - Dirt Free',
    description: '165+ Tomball customers. 45-min response. Fair pricing. Character home care. Chemical-free safe for Tomball ISD families. Serving all Tomball neighborhoods.',
    type: 'website',
  },
};

export default function TomballServiceAreaPage() {
  const faqs = [
    {
      question: "How fast can you get to Tomball?",
      answer: "Average 45 minutes from our Houston base to most Tomball neighborhoods. Old Town Tomball: 45 min. Rosehill: 45 min. North Tomball: 45-50 min. Fast enough for same-day service, professional enough for quality TRUCK POWERED equipment. Many Tomball families tell us the professional results are worth the drive. That's why 165+ Tomball customers choose us!"
    },
    {
      question: "Do you serve all of Tomball?",
      answer: "Absolutely! All Tomball neighborhoods: Old Town Tomball, Rosehill, Northpointe, Tomball Estates, Creekside Park (Tomball side), rural properties, and everywhere in Tomball. We've served 165+ Tomball customers. All Tomball ZIP codes: 77375, 77377, 77382. Plus adjacent areas like Magnolia, Spring, and Cypress."
    },
    {
      question: "Is your cleaning safe for Tomball ISD students?",
      answer: "Yes - 100% chemical-free! Our proprietary 'Super Water' technology uses zero harsh chemicals or soaps. Perfect for Tomball ISD families with students and pets. No toxic fumes, no chemical residue, no harsh smells. Kids can play on carpets immediately after cleaning. Safe enough to drink (proven on TV). Tomball families trust us!"
    },
    {
      question: "Can you handle older character homes in Old Town Tomball?",
      answer: "Absolutely! We have extensive experience with character homes from the 1920s-1960s in Old Town Tomball. We provide gentle carpet restoration, careful cleaning around hardwood floors and vintage features, and expert care that respects your home's history. We can often extend carpet life significantly rather than requiring replacement."
    },
    {
      question: "Do you clean new construction in Rosehill?",
      answer: "Yes - that's one of our specialties! Rosehill is growing rapidly and we clean new construction daily. Remove all construction dust, deep clean builder-grade carpets, prepare entire home before move-in. Experience with all Tomball builders. Pre-move-in packages available for new Tomball homes!"
    },
    {
      question: "Do you offer same-day service in Tomball?",
      answer: "Yes! Same-day service often available. Call by 2 PM for best same-day availability (based on our schedule). Our 45-minute response time makes same-day service achievable. Weekend appointments also available. Flexible scheduling for busy Tomball families!"
    },
    {
      question: "How much does carpet cleaning cost in Tomball?",
      answer: "We offer a 3-rooms-for-$99 special (restrictions apply). Standard pricing: $35-$65 per room based on size and condition. Average Tomball home (1,800-2,500 sq ft): $200-$375 for whole-house carpet cleaning. Fair pricing with no big-city markups. Free quotes always available. Call: (713) 730-2782."
    },
    {
      question: "Can you remove pet stains from carpets?",
      answer: "Yes - with a guarantee! Many Tomball families have dogs (larger yards, rural properties are great for pets!). We specialize in pet stain and odor removal with guaranteed results. If we can't eliminate odor completely, you don't pay. Enzyme treatment breaks down biological matter. Chemical-free process safe for pets."
    },
    {
      question: "Do you work weekends for busy Tomball families?",
      answer: "Yes! We understand Tomball families are busy - work commutes, Tomball ISD activities, family time. Saturday service and select Sunday appointments available. Flexible scheduling to work around your family's needs. Morning and afternoon options!"
    },
    {
      question: "How long do carpets take to dry?",
      answer: "Our TRUCK POWERED equipment extracts so much moisture that even in Houston-area humidity, carpets typically dry in 4-6 hours (vs. 24+ hours with weaker equipment). Walk on carpets immediately with protective covers. Perfect for Tomball families who need quick turnaround!"
    },
    {
      question: "Do you handle water damage emergencies in Tomball?",
      answer: "Yes - 24/7! Emergency line: (713) 730-2782. We respond to Tomball water emergencies (burst pipes, storm damage, appliance leaks) with 45-minute average response. Available holidays and weekends. Professional water extraction and structural drying!"
    },
    {
      question: "Are you a local business or a big corporation?",
      answer: "We're a family-owned business, not a big corporation! We've been serving the Houston area since 1990 and understand small-town Tomball values. No corporate games, no hidden fees, just honest service. That's why word-of-mouth is so strong in Tomball - your neighbors recommend us!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for Tomball Local SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet - Tomball TX",
            "description": "Tomball carpet, tile, and upholstery cleaning service",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tomball",
              "addressRegion": "TX",
              "postalCode": "77375",
              "addressCountry": "US"
            },
            "areaServed": {
              "@type": "City",
              "name": "Tomball",
              "sameAs": "https://en.wikipedia.org/wiki/Tomball,_Texas"
            },
            "telephone": "(713) 730-2782",
            "email": "dirtfreecarpet@ymail.com",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "165"
            }
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-amber-600 via-orange-600 to-red-700 text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Heart className="w-4 h-4" />
              <span>TOMBALL COMMUNITY CHOICE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Tomball&apos;s Trusted<br />
              <span className="block text-amber-200">Carpet & Floor Cleaning Service</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-amber-100">
              Serving 165+ Tomball Families - Where Small-Town Values Meet Professional Service
            </p>

            {/* Tomball-Specific Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-10 max-w-6xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Star className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">Tomball</div>
                <div className="text-xs text-amber-100">Community</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Timer className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">45-Min</div>
                <div className="text-xs text-amber-100">Response</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">Same-Day</div>
                <div className="text-xs text-amber-100">Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Users className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">165+</div>
                <div className="text-xs text-amber-100">Customers</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Award className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">TISD</div>
                <div className="text-xs text-amber-100">Families</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                <Shield className="w-8 h-8 mx-auto mb-2 text-amber-300" />
                <div className="text-lg font-bold">Chem-Free</div>
                <div className="text-xs text-amber-100">Safe</div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-300 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Phone className="w-5 h-5" />
                Call Now: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-orange-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-50 transition-colors shadow-xl hover:shadow-2xl"
              >
                <Send className="w-5 h-5" />
                Get Free Tomball Quote
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-amber-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>45-Minute Response to Tomball</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>165+ Tomball Families Served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-300" />
                <span>Small-Town Service, Big-City Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 2: WHY TOMBALL CHOOSES DIRT FREE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              <span>TRUSTED BY 165+ TOMBALL FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Tomball Families
              <span className="block text-orange-700">Trust Dirt Free Carpet</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tomball isn&apos;t just another Houston suburb - it&apos;s a distinct community with its own proud history and identity. From the historic downtown depot to the annual German Heritage Festival, Tomball maintains small-town charm while growing into the future.
            </p>
          </div>

          {/* Understanding Tomball's Character */}
          <div className="bg-white rounded-2xl p-10 shadow-xl border border-amber-200 mb-12">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Landmark className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Understanding Tomball&apos;s Character</h3>
                <p className="text-gray-700 text-lg mb-4">
                  Whether you live in an older character home near downtown or a brand-new development in Rosehill, you chose Tomball for its community feel, excellent Tomball ISD schools, and family values. 165+ Tomball families trust us because we understand what makes Tomball special.
                </p>
              </div>
            </div>
          </div>

          {/* Key Reasons Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* 45-MINUTE RESPONSE TIME */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Timer className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">⏱️ 45-MINUTE RESPONSE TIME</h3>
              <p className="text-gray-700 mb-4 font-semibold">Professional Service to Your Tomball Home:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Old Town Tomball: 45 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Rosehill/FM 2920: 45 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Northpointe area: 45 minutes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Tomball/Hufsmith: 45-50 minutes</span>
                </li>
              </ul>
              <div className="bg-amber-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">Why 45 Minutes Works:</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Same-day service achievable</li>
                  <li>✓ Professional TRUCK POWERED equipment</li>
                  <li>✓ Quality over proximity - worth the drive</li>
                  <li>✓ Flexible scheduling for Tomball families</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic">Professional service Tomball deserves.</p>
            </div>

            {/* 165+ TOMBALL CUSTOMERS */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">👥 165+ TOMBALL CUSTOMERS</h3>
              <p className="text-gray-700 mb-4 font-semibold">Your Tomball Neighbors Trust Us:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Historic Tomball homeowners</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Tomball ISD families</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Rosehill residents</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>New development homeowners</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Throughout all of Tomball</span>
                </li>
              </ul>
              <div className="bg-amber-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">Why 165+ Tomball families?</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Consistent quality results</li>
                  <li>✓ Fair, honest pricing (no big-city markups)</li>
                  <li>✓ Chemical-free safe for families</li>
                  <li>✓ Understand Tomball values</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic">Word spreads fast in Tomball - your neighbors recommend us.</p>
            </div>

            {/* TOMBALL ISD FAMILY FOCUSED */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">🏫 TOMBALL ISD FAMILY FOCUSED</h3>
              <p className="text-gray-700 mb-4 font-semibold">Tomball ISD Excellence:</p>
              <p className="text-gray-700 mb-4">
                Tomball Independent School District is a major draw for families. Your kids&apos; education matters most.
              </p>
              <div className="bg-amber-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">Serving Tomball ISD Families:</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>✓ Morning appointments (after school drop-off)</li>
                  <li>✓ Afternoon service (during school hours)</li>
                  <li>✓ Weekend availability (busy families)</li>
                  <li>✓ Chemical-free safe for students</li>
                  <li>✓ Fast drying (kids home after school)</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic">From elementary through Tomball High - we serve student families.</p>
            </div>

            {/* SAME-DAY SERVICE */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">📅 SAME-DAY SERVICE FOR TOMBALL</h3>
              <p className="text-gray-700 mb-4 font-semibold">45 Minutes = Flexibility:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Call by 2 PM - often cleaned today</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Morning call - afternoon service possible</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Emergency needs - we respond fast</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Last-minute company - we&apos;ll help</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Flexible scheduling - work with your life</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">No waiting days for service.</p>
            </div>

            {/* CHEMICAL-FREE TECHNOLOGY */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">💚 CHEMICAL-FREE = TOMBALL FAMILY SAFE</h3>
              <p className="text-gray-700 mb-4 font-semibold">&quot;Super Water&quot; Technology:</p>
              <p className="text-gray-700 mb-4">165+ Tomball families choose chemical-free:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Safe for kids (Tomball ISD students!)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Safe for pets (Tomball loves pets!)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Allergy-friendly (no chemical irritants)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>No harsh smells (breathe easy immediately)</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">Tomball ISD students and Tomball pets: Safe to play on carpets immediately.</p>
            </div>

            {/* TRUCK POWERED EQUIPMENT */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">🚛 TRUCK POWERED PROFESSIONAL EQUIPMENT</h3>
              <p className="text-gray-700 mb-4 font-semibold">Not Portable Consumer Machines:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>10x more powerful suction than portable units</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Faster drying (Houston-area humidity)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Deeper clean (professional-grade results)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Diesel-powered (unlimited capacity)</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">Professional equipment for Tomball homes.</p>
            </div>

            {/* OLD TOMBALL TO NEW TOMBALL */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Home className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">🏡 OLD TOMBALL TO NEW TOMBALL</h3>
              <p className="text-gray-700 mb-4 font-semibold">We Know All of Tomball:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Historic homes near downtown (character and charm)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Established neighborhoods (1980s-90s homes)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Rosehill area (growing rapidly)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>New developments (modern construction)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Rural properties (larger lots, acreage)</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">From character homes to new construction - we handle them all.</p>
            </div>

            {/* COMMUNITY-FOCUSED SERVICE */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">🎪 COMMUNITY-FOCUSED SERVICE</h3>
              <p className="text-gray-700 mb-4 font-semibold">We Understand Tomball Values:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Community events (German Heritage Festival, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Local business support (shop local mentality)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Small-town friendliness (neighbors helping neighbors)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Family values (traditional, community-oriented)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Honest service (no big-city games)</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">We&apos;re not a big corporation - we&apos;re a family business serving Tomball families.</p>
            </div>

            {/* FAIR PRICING */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">💰 FAIR PRICING FOR TOMBALL FAMILIES</h3>
              <p className="text-gray-700 mb-4 font-semibold">Honest Value:</p>
              <ul className="space-y-2 text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Transparent - no hidden fees</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Fair rates - quality at reasonable prices</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Special offers - 3 rooms for $99</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>No surprises - honest assessments</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>No big-city markups - fair value</span>
                </li>
              </ul>
              <p className="text-sm text-orange-700 font-semibold italic">Quality service at prices that respect Tomball families&apos; budgets.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 3: TOMBALL NEIGHBORHOODS WE SERVE
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="w-4 h-4" />
              <span>COMPLETE TOMBALL COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Serving Every
              <span className="block text-orange-700">Tomball Neighborhood</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From historic downtown to the newest developments - we serve all of Tomball and surrounding areas.
            </p>
          </div>

          {/* Neighborhoods Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

            {/* Old Town Tomball */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Landmark className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Old Town Tomball</h3>
                  <p className="text-sm text-orange-700 font-semibold">Historic Downtown</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">Original Tomball Character:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Historic downtown area</li>
                <li>• Character homes (1920s-1960s)</li>
                <li>• Near Tomball Depot</li>
                <li>• Walking distance to Main Street</li>
                <li>• Small-town charm</li>
                <li>• Mix of original and renovated homes</li>
              </ul>
              <div className="bg-white rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-gray-900 mb-1">Services Popular in Old Town:</p>
                <ul className="text-xs text-gray-700 space-y-0.5">
                  <li>✓ Carpet restoration (older homes)</li>
                  <li>✓ Character home care</li>
                  <li>✓ Tile & grout deep cleaning</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45 minutes</span>
              </div>
            </div>

            {/* Rosehill Area */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-orange-400 hover:border-orange-600 transition-colors relative">
              <div className="absolute top-4 right-4">
                <span className="bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-full">⭐ RAPID GROWTH</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Rosehill Area</h3>
                  <p className="text-sm text-orange-700 font-semibold">Fastest Growing Tomball</p>
                </div>
              </div>
              <p className="text-gray-700 mb-3">FM 2920 Corridor:</p>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• FM 2920 corridor</li>
                <li>• Rapid development</li>
                <li>• Mix of new and established</li>
                <li>• Convenient location</li>
                <li>• Tomball ISD schools</li>
                <li>• Shopping and dining nearby</li>
              </ul>
              <div className="bg-white rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-gray-900 mb-1">Services Popular in Rosehill:</p>
                <ul className="text-xs text-gray-700 space-y-0.5">
                  <li>✓ New construction cleaning</li>
                  <li>✓ Carpet cleaning (all home types)</li>
                  <li>✓ Tile & grout services</li>
                  <li>✓ Pet stain removal</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45 minutes</span>
              </div>
            </div>

            {/* Northpointe */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Northpointe</h3>
                  <p className="text-sm text-orange-700 font-semibold">Family Tomball Neighborhood</p>
                </div>
              </div>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Established community</li>
                <li>• Family-oriented</li>
                <li>• Good Tomball ISD schools</li>
                <li>• Mix of home styles</li>
                <li>• Quiet neighborhoods</li>
              </ul>
              <div className="bg-white rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-gray-900 mb-1">Services Popular:</p>
                <ul className="text-xs text-gray-700 space-y-0.5">
                  <li>✓ Carpet cleaning (family homes)</li>
                  <li>✓ Pet stain removal</li>
                  <li>✓ Upholstery cleaning</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45 minutes</span>
              </div>
            </div>

            {/* Tomball/Hufsmith Area */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Tomball / Hufsmith Area</h3>
                  <p className="text-sm text-orange-700 font-semibold">North Tomball</p>
                </div>
              </div>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• More rural feel</li>
                <li>• Larger lots</li>
                <li>• Mix of home types</li>
                <li>• Quiet living</li>
                <li>• Close to city amenities</li>
              </ul>
              <div className="bg-white rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-gray-900 mb-1">Services Popular:</p>
                <ul className="text-xs text-gray-700 space-y-0.5">
                  <li>✓ Carpet and tile cleaning</li>
                  <li>✓ Complete home services</li>
                  <li>✓ Pet stain removal</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45-50 minutes</span>
              </div>
            </div>

            {/* Tomball Estates */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Home className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Tomball Estates</h3>
                  <p className="text-sm text-orange-700 font-semibold">Established Tomball</p>
                </div>
              </div>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Mature community</li>
                <li>• Family homes</li>
                <li>• Good schools</li>
                <li>• Traditional neighborhood</li>
              </ul>
              <div className="flex items-center gap-2 text-sm mt-auto">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45 minutes</span>
              </div>
            </div>

            {/* Creekside Park */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-8 h-8 text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Creekside Park</h3>
                  <p className="text-sm text-orange-700 font-semibold">Tomball Sections</p>
                </div>
              </div>
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                <li>• Modern homes</li>
                <li>• Master-planned amenities</li>
                <li>• Family-focused</li>
                <li>• Rapid growth</li>
              </ul>
              <div className="flex items-center gap-2 text-sm mt-auto">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="font-semibold text-orange-700">Response Time: 45 minutes</span>
              </div>
            </div>

          </div>

          {/* Other Areas */}
          <div className="bg-amber-50 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Other Tomball Areas We Serve:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Downtown Tomball Commercial</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Historic Main Street area</li>
                  <li>• Small businesses</li>
                  <li>• Community hub</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Willow Wood</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Established neighborhood</li>
                  <li>• Family homes</li>
                  <li>• Quiet community</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Tomball West</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Newer developments</li>
                  <li>• Growing area</li>
                  <li>• Modern homes</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Grand Lakes (Tomball side)</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Lakefront living</li>
                  <li>• Family amenities</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Rural Properties */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Rural Tomball Areas:</h3>
            <div className="flex items-start gap-4">
              <Home className="w-10 h-10 text-orange-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Acreage Properties</h4>
                <ul className="text-gray-700 space-y-1 mb-3">
                  <li>• Larger lots (1-5+ acres)</li>
                  <li>• Horse properties</li>
                  <li>• Rural living near city</li>
                  <li>• Tomball mailing address</li>
                </ul>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span className="font-semibold text-orange-700">Response Time: 45-50 minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Adjacent Areas */}
          <div className="bg-white rounded-xl p-8 border-2 border-amber-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Adjacent Areas We Serve:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Magnolia (north/northwest of Tomball)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">The Woodlands (east of Tomball)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Cypress (south of Tomball)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Spring (southeast of Tomball)</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Klein (south/southeast)</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 italic">Response Time: 40-55 minutes to adjacent areas</p>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Don&apos;t See Your Tomball Neighborhood?</h3>
            <p className="text-lg mb-6">We serve ALL of Tomball and surrounding northwest Houston areas!</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-white text-orange-700 px-6 py-3 rounded-lg font-bold hover:bg-amber-50 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call to confirm: (713) 730-2782
              </a>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-amber-300 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text your neighborhood
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 4: TOMBALL ZIP CODES SERVED
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Navigation className="w-4 h-4" />
              <span>COMPLETE ZIP CODE COVERAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tomball ZIP Codes
              <span className="block text-orange-700">We Service</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">

            {/* Primary Tomball ZIP Codes */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-amber-300 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Primary Tomball ZIP Codes:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">77375</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">77375</h4>
                    <p className="text-gray-700">Central Tomball, historic downtown, established neighborhoods</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">77377</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">77377</h4>
                    <p className="text-gray-700">Rosehill area, FM 2920 corridor, rapid growth area</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-amber-50 rounded-lg">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">77382</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">77382</h4>
                    <p className="text-gray-700">North Tomball, Hufsmith area, rural properties</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Adjacent ZIP Codes */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Adjacent Northwest Houston ZIP Codes:</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-3 bg-amber-50 rounded-lg text-center">
                  <div className="font-bold text-orange-700 text-xl mb-1">77354</div>
                  <p className="text-sm text-gray-700">Magnolia area (north of Tomball)</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg text-center">
                  <div className="font-bold text-orange-700 text-xl mb-1">77389</div>
                  <p className="text-sm text-gray-700">Spring area (east/southeast of Tomball)</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg text-center">
                  <div className="font-bold text-orange-700 text-xl mb-1">77433</div>
                  <p className="text-sm text-gray-700">Cypress area (south of Tomball)</p>
                </div>
              </div>
            </div>

            {/* ZIP Code Checker CTA */}
            <div className="bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Not Sure of Your ZIP Code?</h3>
              <p className="text-lg mb-6">We can help! Call or text us to confirm we service your area.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 bg-white text-orange-700 px-6 py-3 rounded-lg font-bold hover:bg-amber-50 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call: (713) 730-2782
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-amber-300 transition-colors"
                >
                  <Send className="w-5 h-5" />
                  Check Your ZIP Code
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 5: TOMBALL SERVICES
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              <span>COMPLETE CLEANING SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete Cleaning Services
              <span className="block text-orange-700">for Tomball Homes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything Your Tomball Home Needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-2 gap-8">

            {/* Residential Carpet Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-orange-400 shadow-lg relative">
              <div className="absolute top-6 right-6">
                <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">⭐ MOST POPULAR</span>
              </div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🏠 Residential Carpet Cleaning</h3>
                  <p className="text-orange-700 font-semibold">Perfect for Tomball Family Homes</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">Why 165+ Tomball families love our carpet cleaning:</p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Chemical-free Super Water (safe for Tomball ISD kids!)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>TRUCK POWERED equipment (professional results)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>45-minute response (convenient service)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Same-day available (call by 2 PM)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Deep cleaning (high-traffic family areas)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Pet stain removal (Tomball loves pets!)</span>
                </li>
              </ul>
              <div className="bg-white rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-gray-900 mb-1">Special: 3 Rooms for $99</p>
                <p className="text-xs text-gray-600">(furnished homes, restrictions apply)</p>
              </div>
              <p className="text-sm text-gray-600 mb-4">Most Popular in: All Tomball neighborhoods, old and new</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule Tomball Carpet Cleaning
              </Link>
            </div>

            {/* Character Home Specialists */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Landmark className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🏚️ Character Home Specialists</h3>
                  <p className="text-orange-700 font-semibold">Historic Tomball Home Care</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">Old Town Tomball and character homes need special care:</p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Older carpet restoration (extend life)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Hardwood floor protection (careful cleaning)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Gentle cleaning for vintage homes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Respect for character and history</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Expert care for older properties</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600 mb-4">Popular in: Old Town Tomball, historic downtown, established neighborhoods</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule Character Home Cleaning
              </Link>
            </div>

            {/* New Construction Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🏗️ New Construction Cleaning</h3>
                  <p className="text-orange-700 font-semibold">Essential for Growing Tomball</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">Rosehill and new developments:</p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Construction dust removal (throughout home)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Builder-grade carpet deep cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Pre-move-in services (start fresh)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Tile & grout initial cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Complete home preparation</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600 mb-4">Popular in: Rosehill, new Tomball developments, Creekside Park</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule New Construction Cleaning
              </Link>
            </div>

            {/* Tile & Grout Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200 shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🧽 Tile & Grout Cleaning</h3>
                  <p className="text-orange-700 font-semibold">Essential for Tomball Homes</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Kitchen tile cleaning (family kitchens)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Bathroom tile & grout (master and guest baths)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Entryway tile (first impressions)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Grout restoration (original color)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Professional sealing (protection)</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600 mb-4">Popular in: All Tomball neighborhoods</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule Tomball Tile Cleaning
              </Link>
            </div>

            {/* Pet Stain & Odor Removal */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-300 shadow-lg relative">
              <div className="absolute top-6 right-6">
                <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">⭐ POPULAR</span>
              </div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <PawPrint className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🐕 Pet Stain & Odor Removal</h3>
                  <p className="text-orange-700 font-semibold">Tomball is Pet-Friendly!</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">Tomball parks, larger yards, rural properties:</p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Urine stain removal (carpets and padding)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Odor elimination guarantee (if we can&apos;t remove, free)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Pet accident treatment (safe for pets)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Chemical-free (pets return immediately)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Enzyme-based treatment</span>
                </li>
              </ul>
              <p className="text-sm font-semibold text-orange-700 mb-4">Tomball loves pets: We handle the accidents!</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule Tomball Pet Stain Removal
              </Link>
            </div>

            {/* Upholstery Cleaning */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 border-2 border-amber-200 shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Sofa className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">🛋️ Upholstery Cleaning</h3>
                  <p className="text-orange-700 font-semibold">Keep Tomball Furniture Fresh</p>
                </div>
              </div>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Sofa and sectional cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Dining chair restoration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Recliners and loveseats</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Chemical-free safe (kids and pets)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Fast drying</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600 mb-4">Great for: Family rooms, living rooms, dining areas</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-5 h-5" />
                Schedule Tomball Upholstery Cleaning
              </Link>
            </div>

          </div>

          {/* Additional Services Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

            {/* Water Damage Restoration */}
            <div className="bg-red-50 rounded-xl p-6 border-2 border-red-300">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-3">
                <CloudRain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">💧 Water Damage Restoration</h3>
              <p className="text-sm text-gray-700 mb-3">24/7 Emergency Service for Tomball</p>
              <ul className="text-xs text-gray-700 space-y-1 mb-4">
                <li>• 45-minute response</li>
                <li>• Available 24/7/365</li>
                <li>• Professional extraction</li>
              </ul>
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-red-700 transition-colors w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                Emergency: (713) 730-2782
              </a>
            </div>

            {/* Air Duct Cleaning */}
            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-3">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">🌬️ Air Duct Cleaning</h3>
              <p className="text-sm text-gray-700 mb-3">Important for Tomball Homes</p>
              <ul className="text-xs text-gray-700 space-y-1 mb-4">
                <li>• Allergen reduction</li>
                <li>• HVAC efficiency</li>
                <li>• Indoor air quality</li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-4 h-4" />
                Schedule Air Duct
              </Link>
            </div>

            {/* Area Rug Cleaning */}
            <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mb-3">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">🧶 Area Rug Cleaning</h3>
              <p className="text-sm text-gray-700 mb-3">Professional Rug Care</p>
              <ul className="text-xs text-gray-700 space-y-1 mb-4">
                <li>• Oriental & Persian rugs</li>
                <li>• Modern designer rugs</li>
                <li>• Expert care</li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-4 h-4" />
                Schedule Rug Cleaning
              </Link>
            </div>

            {/* Commercial Services */}
            <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-300">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-3">
                <Store className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">🏢 Commercial Services</h3>
              <p className="text-sm text-gray-700 mb-3">Tomball Business Cleaning</p>
              <ul className="text-xs text-gray-700 space-y-1 mb-4">
                <li>• Office carpet cleaning</li>
                <li>• Main Street businesses</li>
                <li>• After-hours available</li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-gray-800 transition-colors w-full justify-center"
              >
                <ArrowRight className="w-4 h-4" />
                Business Quote
              </Link>
            </div>

          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-white">
            <Phone className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Call for Tomball Service</h3>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 text-3xl font-bold hover:text-amber-200 transition-colors"
            >
              (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 6: TOMBALL PROBLEMS WE SOLVE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Target className="w-4 h-4" />
              <span>35+ YEARS SERVING TOMBALL FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tomball Cleaning Challenges?
              <span className="block text-orange-700">We&apos;ve Solved Them</span>
            </h2>
          </div>

          {/* Problems Grid */}
          <div className="grid md:grid-cols-2 gap-8">

            {/* Character Home Care */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Landmark className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">🏚️ Character Home Care</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Old Town Tomball&apos;s Historic Homes:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Older carpets need gentle restoration</li>
                  <li>• Hardwood floors near carpeted areas</li>
                  <li>• Vintage homes require careful treatment</li>
                  <li>• Want to preserve character</li>
                  <li>• Extend life rather than replace</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Gentle carpet restoration techniques</li>
                  <li>✓ Careful around hardwood and vintage features</li>
                  <li>✓ Expert care for older properties</li>
                  <li>✓ Extend carpet life significantly</li>
                  <li>✓ Preserve your home&apos;s character</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">Old Town Tomball: We respect your home&apos;s history.</p>
            </div>

            {/* Rosehill Rapid Growth */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">🏗️ Rosehill Rapid Growth</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">New Construction Everywhere:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Construction dust from nearby building</li>
                  <li>• New home builder-grade carpet needs cleaning</li>
                  <li>• Pre-move-in deep cleaning wanted</li>
                  <li>• Dust tracked from construction sites</li>
                  <li>• Want fresh start in new Tomball home</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Post-construction cleaning specialists</li>
                  <li>✓ Remove all construction dust thoroughly</li>
                  <li>✓ Deep clean before furniture arrives</li>
                  <li>✓ Experience with Tomball builders</li>
                  <li>✓ Fresh start for your new Tomball home</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">Rosehill: We clean construction dust daily.</p>
            </div>

            {/* High-Traffic Tomball ISD Families */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">🏫 High-Traffic Tomball ISD Families</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Active Students = Active Homes:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Kids constantly in and out</li>
                  <li>• School backpacks, sports gear tracking dirt</li>
                  <li>• High-traffic family areas worn</li>
                  <li>• Stairs, hallways showing use</li>
                  <li>• Need safe cleaning for students</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Chemical-free safe for Tomball ISD students</li>
                  <li>✓ Deep extraction of embedded dirt</li>
                  <li>✓ High-traffic area restoration</li>
                  <li>✓ Fast drying (students home after school)</li>
                  <li>✓ Work around school schedules</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">From elementary to Tomball High - we serve student families.</p>
            </div>

            {/* Pet-Friendly Tomball */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <PawPrint className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">🐕 Pet-Friendly Tomball</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Larger Yards, Rural Properties:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Dogs love Tomball&apos;s larger yards</li>
                  <li>• Rural properties with outdoor pets</li>
                  <li>• Muddy paws from yards</li>
                  <li>• Pet accidents happen</li>
                  <li>• Urine stains and odors</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Guaranteed odor removal (or it&apos;s free)</li>
                  <li>✓ Safe chemical-free for pets</li>
                  <li>✓ Enzyme treatment breaks down stains</li>
                  <li>✓ Pets return to carpet immediately</li>
                  <li>✓ Experience with all pet issues</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">Tomball yards: Great for pets, we clean up after them.</p>
            </div>

            {/* Budget-Conscious Quality */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">💰 Budget-Conscious Quality</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Tomball Values Matter:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Want professional results</li>
                  <li>• Price is a consideration</li>
                  <li>• Don&apos;t want cheap shortcuts</li>
                  <li>• Need reliable service</li>
                  <li>• Want fair, honest pricing</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Transparent pricing (no hidden fees)</li>
                  <li>✓ Quality equipment and results</li>
                  <li>✓ Fair rates for professional service</li>
                  <li>✓ Special offers (3 rooms $99)</li>
                  <li>✓ No big-city markups</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">Quality service at fair prices for Tomball families.</p>
            </div>

            {/* Small-Town Community Values */}
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-amber-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">🎪 Small-Town Community Values</h3>
              </div>
              <p className="text-gray-700 font-semibold mb-3">Tomball&apos;s Unique Character:</p>
              <div className="bg-red-50 rounded-lg p-4 mb-4">
                <p className="font-semibold text-gray-900 mb-2">The Problem:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Want friendly, personable service</li>
                  <li>• Tired of corporate treatment</li>
                  <li>• Value local business support</li>
                  <li>• Community reputation matters</li>
                  <li>• Word-of-mouth important</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-900 mb-2">Our Solution:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>✓ Family business, not corporation</li>
                  <li>✓ Small-town friendly service</li>
                  <li>✓ Part of Tomball community</li>
                  <li>✓ Reputation-based (neighbors recommend us)</li>
                  <li>✓ Honest, straightforward service</li>
                </ul>
              </div>
              <p className="text-sm text-orange-700 font-semibold italic mt-4">We understand Tomball values - we share them.</p>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 7: TOMBALL TESTIMONIALS
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4" />
              <span>165+ HAPPY TOMBALL CUSTOMERS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Tomball
              <span className="block text-orange-700">Customers Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real Reviews from 165+ Tomball Neighbors
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">

            {/* Testimonial 1 - Old Town Character Home */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;We&apos;re in Old Town Tomball with a 1950s home. They took such care with our vintage house - gently restored our carpets and were careful around our hardwood floors. They understand character homes. Highly recommend for historic Tomball!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Old Town Tomball Homeowner</p>
                <p className="text-sm text-gray-600">Carpet Restoration | Character Home</p>
              </div>
            </div>

            {/* Testimonial 2 - Rosehill New Construction */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;Just moved into a new home in Rosehill. Tyler cleaned all the construction dust before we moved in - made such a difference! Chemical-free was important with our Tomball ISD kids. Great service for new Tomball homes!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Rosehill Family</p>
                <p className="text-sm text-gray-600">New Construction Cleaning | Tech: Tyler</p>
              </div>
            </div>

            {/* Testimonial 3 - Long-Time Resident */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;We&apos;ve lived in Tomball for 20 years and these guys are the best! Fair pricing, professional service, and they treat you like neighbors. That&apos;s what Tomball is all about. Highly recommend!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Long-Time Tomball Resident</p>
                <p className="text-sm text-gray-600">Carpet Cleaning</p>
              </div>
            </div>

            {/* Testimonial 4 - Pet Owner */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;Our dogs had multiple accidents and the smell was terrible. They guaranteed odor removal and delivered completely! Smell is 100% gone. Perfect for Tomball pet owners with big yards!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Tomball Pet Owner | Northpointe</p>
                <p className="text-sm text-gray-600">Pet Odor Removal</p>
              </div>
            </div>

            {/* Testimonial 5 - Tomball ISD Family */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;Same-day service was perfect for our busy schedule. Called in the morning, cleaned that afternoon. Kids were home from Tomball ISD schools and playing on carpets by evening. Great service!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Tomball ISD Family</p>
                <p className="text-sm text-gray-600">Carpet Cleaning</p>
              </div>
            </div>

            {/* Testimonial 6 - Honest Pricing */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 shadow-lg border-2 border-amber-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                &quot;Honest pricing and quality work. No big-city games or hidden fees. They told us what we needed and didn&apos;t try to upsell unnecessary services. That&apos;s the Tomball way. Will definitely use again!&quot;
              </p>
              <div className="border-t border-amber-200 pt-4">
                <p className="font-bold text-gray-900">Tomball Homeowner</p>
                <p className="text-sm text-gray-600">Carpet & Tile Cleaning</p>
              </div>
            </div>

          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-2">165+ Happy Tomball Customers!</h3>
            <p className="text-lg mb-6">Join your Tomball neighbors who trust us with their homes</p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-orange-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-50 transition-colors shadow-xl"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782
            </a>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 8: RESPONSE TIME & COVERAGE
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Timer className="w-4 h-4" />
              <span>RELIABLE SERVICE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Reliable Service to
              <span className="block text-orange-700">Your Tomball Home</span>
            </h2>
            <p className="text-5xl font-bold text-orange-600 mb-4">45-MINUTE AVERAGE RESPONSE</p>
          </div>

          {/* Quality vs Proximity */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-green-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
                What You GET for 45 Minutes
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">TRUCK POWERED Equipment</p>
                    <p className="text-sm text-gray-600">Not portable machines - 10x more powerful</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Professional-Grade Results</p>
                    <p className="text-sm text-gray-600">Deep extraction, faster drying</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Chemical-Free Technology</p>
                    <p className="text-sm text-gray-600">Unique to us - safe for families</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">35+ Years Expertise</p>
                    <p className="text-sm text-gray-600">Experienced, professional service</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Fair Pricing</p>
                    <p className="text-sm text-gray-600">No big-city markups</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-red-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <AlertCircle className="w-8 h-8 text-red-600" />
                What You DON&apos;T Get
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Portable &quot;Good Enough&quot; Equipment</p>
                    <p className="text-sm text-gray-600">Weak suction, longer drying times</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Harsh Chemicals</p>
                    <p className="text-sm text-gray-600">Toxic fumes, not safe for families</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Rushed Jobs</p>
                    <p className="text-sm text-gray-600">Quality takes time</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Corporate Treatment</p>
                    <p className="text-sm text-gray-600">Impersonal, by-the-book service</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-900">Hidden Fees</p>
                    <p className="text-sm text-gray-600">Surprise charges, upselling</p>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Response Times by Area */}
          <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-amber-300 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Response Times to Tomball Communities:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Old Town Tomball</p>
                  <p className="text-sm text-gray-600">45 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Rosehill / FM 2920</p>
                  <p className="text-sm text-gray-600">45 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Northpointe</p>
                  <p className="text-sm text-gray-600">45 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Central Tomball</p>
                  <p className="text-sm text-gray-600">45 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Tomball Estates</p>
                  <p className="text-sm text-gray-600">45 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-lg">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Hufsmith / Rural</p>
                  <p className="text-sm text-gray-600">45-50 minutes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl p-8 text-center border-2 border-orange-300">
            <p className="text-2xl font-bold text-gray-900 mb-4">
              &quot;Tomball families tell us: <span className="text-orange-700">&apos;The quality is worth the drive.&apos;</span>&quot;
            </p>
            <p className="text-lg text-gray-700">Same-day service available - call by 2 PM</p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 9: PRICING
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <DollarSign className="w-4 h-4" />
              <span>FAIR & TRANSPARENT</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tomball Service Pricing
              <span className="block text-orange-700">Fair & Transparent</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Honest Pricing for Tomball Families
            </p>
          </div>

          {/* Special Offer - Featured */}
          <div className="bg-gradient-to-br from-orange-600 to-red-700 rounded-2xl p-10 text-white mb-12 shadow-2xl border-4 border-amber-400">
            <div className="text-center">
              <div className="inline-block bg-amber-400 text-gray-900 px-6 py-2 rounded-full font-bold mb-4">
                💰 TOMBALL SPECIAL
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-4">Carpet Cleaning Special</h3>
              <p className="text-6xl font-bold mb-4">3 Rooms for $99</p>
              <ul className="text-lg space-y-2 mb-6 max-w-2xl mx-auto">
                <li>✓ Perfect for Tomball family homes</li>
                <li>✓ Includes free speed dry</li>
                <li>✓ Chemical-free Super Water cleaning</li>
                <li>✓ Start with your worst room first</li>
                <li>✓ Available for furnished homes</li>
              </ul>
              <p className="text-sm mb-6">Restrictions apply - call for details</p>
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-white text-orange-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-50 transition-colors shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
              <p className="text-sm mt-4">Fair value for Tomball families!</p>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Residential Carpet Cleaning:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between"><span>Per room:</span> <span className="font-semibold">$35-$65</span></li>
                <li className="flex justify-between"><span>Tomball average home (1,800-2,500 sq ft):</span> <span className="font-semibold">$200-$375</span></li>
                <li className="flex justify-between"><span>Master bedroom + closet:</span> <span className="font-semibold">$75-$95</span></li>
                <li className="flex justify-between"><span>Stairs:</span> <span className="font-semibold">$3-$5 per step</span></li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Character Home Care:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Gentle restoration: Standard pricing applies</li>
                <li>• Expert care for vintage homes</li>
                <li>• Honest assessment of carpet life</li>
                <li>• Extend vs. replace guidance: Free</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">New Construction Cleaning:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Post-construction deep clean: Custom quote</li>
                <li>• Builder-grade carpet cleaning: Standard pricing</li>
                <li>• Pre-move-in complete home: $250-$500+</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tile & Grout Cleaning:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between"><span>Per square foot:</span> <span className="font-semibold">$0.75-$1.50</span></li>
                <li className="flex justify-between"><span>Average Tomball kitchen (150 sq ft):</span> <span className="font-semibold">$115-$225</span></li>
                <li className="flex justify-between"><span>Master bath (100 sq ft):</span> <span className="font-semibold">$75-$150</span></li>
                <li className="flex justify-between"><span>Grout sealing:</span> <span className="font-semibold">+$0.25-$0.50/sq ft</span></li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Upholstery Cleaning:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between"><span>Sofa:</span> <span className="font-semibold">$125-$200</span></li>
                <li className="flex justify-between"><span>Sectional:</span> <span className="font-semibold">$175-$300</span></li>
                <li className="flex justify-between"><span>Loveseat:</span> <span className="font-semibold">$85-$135</span></li>
                <li className="flex justify-between"><span>Dining chairs:</span> <span className="font-semibold">$25-$45 each</span></li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Pet Stain & Odor Removal:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between"><span>Per area:</span> <span className="font-semibold">$35-$85</span></li>
                <li>• Odor guarantee: Eliminate or free</li>
                <li>• Enzyme treatment included</li>
              </ul>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border-2 border-red-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Water Damage Restoration:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Emergency service: $200+ (depends on situation)</li>
                <li className="flex justify-between"><span>Water extraction:</span> <span className="font-semibold">$3.50-$7.00/sq ft</span></li>
                <li>• Full restoration: Custom quote</li>
                <li>• 24/7 emergency - 45-minute response</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Air Duct Cleaning:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex justify-between"><span>Tomball average home:</span> <span className="font-semibold">$400-$600</span></li>
                <li className="flex justify-between"><span>Per vent:</span> <span className="font-semibold">$25-$50</span></li>
                <li>• Whole system cleaning</li>
              </ul>
            </div>

          </div>

          {/* No Hidden Fees */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-300 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">No Hidden Fees:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-gray-700">Transparent pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-gray-700">No travel charges</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-gray-700">No surprises</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-gray-700">No big-city markups</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <span className="text-gray-700">Small-town values</span>
              </div>
            </div>
          </div>

          {/* Free Quotes */}
          <div className="text-center bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Free Quotes for Tomball:</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-white text-orange-700 px-6 py-3 rounded-lg font-bold hover:bg-amber-50 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-amber-300 transition-colors"
              >
                <Send className="w-5 h-5" />
                Request Online Quote
              </Link>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-white text-orange-700 px-6 py-3 rounded-lg font-bold hover:bg-amber-50 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Photos for Estimate
              </a>
            </div>
            <p className="text-sm mt-4">No Obligation - No Pressure</p>
          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 10: FAQ
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <HelpCircle className="w-4 h-4" />
              <span>TOMBALL QUESTIONS ANSWERED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tomball Customer
              <span className="block text-orange-700">Questions Answered</span>
            </h2>
          </div>

          {/* FAQ Accordion */}
          <FaqAccordion faqs={faqs} />

        </div>
      </section>

      {/* ============================================
          SECTION 11: WHY TOMBALL TRUSTS US
          ============================================ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <BadgeCheck className="w-4 h-4" />
              <span>TRUSTED BY 165+ TOMBALL FAMILIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Trusted by 165+
              <span className="block text-orange-700">Tomball Families</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              165+ Tomball families prove we&apos;re the right choice.
            </p>
          </div>

          {/* Trust Factors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Users className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">👥 165+ Tomball Customers</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Growing customer base</li>
                <li>• Old Town homeowners</li>
                <li>• Rosehill families</li>
                <li>• All of Tomball</li>
                <li>• Word-of-mouth strong</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Timer className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">⏱️ 45-Minute Response</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Reliable to Tomball</li>
                <li>• Same-day achievable</li>
                <li>• Flexible scheduling</li>
                <li>• Professional speed</li>
                <li>• Quality results</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Award className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">🏫 Tomball ISD Family Focused</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Understand priorities</li>
                <li>• Safe for students</li>
                <li>• School schedules</li>
                <li>• High-traffic specialists</li>
                <li>• TISD families trust us</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Shield className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">💚 Chemical-Free Safe</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Super Water technology</li>
                <li>• Safe for kids and pets</li>
                <li>• No harsh chemicals</li>
                <li>• Allergy-friendly</li>
                <li>• Health-conscious</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Zap className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">🚛 Professional Equipment</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• TRUCK POWERED system</li>
                <li>• 10x more powerful</li>
                <li>• Better in humidity</li>
                <li>• Fast drying</li>
                <li>• Quality expected</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Landmark className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">🏚️ Character Home Specialists</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Gentle care for vintage</li>
                <li>• Respect historic properties</li>
                <li>• Old Town expertise</li>
                <li>• Extend carpet life</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Building2 className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">🏗️ New Construction Experts</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Rosehill growth specialists</li>
                <li>• Construction dust removal</li>
                <li>• Pre-move-in services</li>
                <li>• All Tomball builders</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <DollarSign className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">💰 Fair Pricing</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Transparent, honest</li>
                <li>• No big-city markups</li>
                <li>• Quality at reasonable rates</li>
                <li>• Special offers</li>
                <li>• Small-town values</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Heart className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">🏡 Family Business</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Not a corporation</li>
                <li>• Small-town friendly</li>
                <li>• Community-focused</li>
                <li>• Honest service</li>
                <li>• Local reputation matters</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <Star className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">⭐ 35+ Years Serving Area</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Since 1990 in Houston area</li>
                <li>• Know northwest Houston</li>
                <li>• Watched Tomball grow</li>
                <li>• Trusted local company</li>
                <li>• Reliable service</li>
              </ul>
            </div>

            <div className="bg-amber-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors">
              <BadgeCheck className="w-12 h-12 mx-auto mb-3 text-orange-600" />
              <h3 className="font-bold text-gray-900 mb-2">💯 Satisfaction Guaranteed</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Stand behind our work</li>
                <li>• Professional results</li>
                <li>• If not satisfied, we fix it</li>
                <li>• Quality you can count on</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================
          SECTION 12: FINAL TOMBALL CTA
          ============================================ */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Ready to Experience
              <span className="block text-orange-700">Small-Town Service?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;re Ready to Serve Your Tomball Home
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

            <div className="bg-white rounded-xl p-6 shadow-xl border-2 border-orange-300 text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">📞 CALL NOW</h3>
              <a href="tel:7137302782" className="text-2xl font-bold text-orange-700 hover:text-orange-800 transition-colors">
                (713) 730-2782
              </a>
              <p className="text-sm text-gray-600 mt-2">45 minutes avg response</p>
              <p className="text-sm text-gray-600">Mon-Fri 8AM-6PM</p>
              <p className="text-sm text-gray-600">Sun 10AM-4PM</p>
              <a
                href="tel:7137302782"
                className="mt-4 inline-flex items-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-full justify-center"
              >
                <Phone className="w-5 h-5" />
                Call for Tomball Service
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl border-2 border-amber-200 text-center">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">💬 TEXT US</h3>
              <a href="sms:7137302782" className="text-2xl font-bold text-orange-700 hover:text-orange-800 transition-colors">
                (713) 730-2782
              </a>
              <p className="text-sm text-gray-600 mt-2">Send photos of your</p>
              <p className="text-sm text-gray-600">Tomball home</p>
              <p className="text-sm text-gray-600">Quick estimate</p>
              <a
                href="sms:7137302782"
                className="mt-4 inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-amber-700 transition-colors w-full justify-center"
              >
                <MessageSquare className="w-5 h-5" />
                Text Our Team
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl border-2 border-amber-200 text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">📧 EMAIL</h3>
              <a href="mailto:dirtfreecarpet@ymail.com" className="text-lg font-bold text-orange-700 hover:text-orange-800 transition-colors break-all">
                dirtfreecarpet@ymail.com
              </a>
              <p className="text-sm text-gray-600 mt-2">Detailed inquiries</p>
              <p className="text-sm text-gray-600">24-hour response</p>
              <a
                href="mailto:dirtfreecarpet@ymail.com"
                className="mt-4 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors w-full justify-center"
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl border-2 border-amber-200 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">📝 REQUEST QUOTE</h3>
              <p className="text-gray-700 mt-2">Online form</p>
              <p className="text-gray-700">Fast response</p>
              <p className="text-gray-700">Free Tomball pricing</p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors w-full justify-center"
              >
                <Send className="w-5 h-5" />
                Get Free Quote
              </Link>
            </div>

          </div>

          {/* Emergency CTA */}
          <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-8 text-center text-white mb-12 shadow-2xl">
            <CloudRain className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-2">🚨 WATER EMERGENCY?</h3>
            <p className="text-xl mb-4">24/7 Emergency: (713) 730-2782</p>
            <p className="text-lg mb-6">45-minute response to Tomball emergencies</p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-red-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Emergency Call
            </a>
          </div>

          {/* Services List */}
          <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-amber-300 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Tomball Services:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="flex items-center gap-2">
                <Home className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Carpet Cleaning (Chemical-Free)</span>
              </div>
              <div className="flex items-center gap-2">
                <Landmark className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Character Home Care (Old Town)</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">New Construction (Rosehill)</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Tile & Grout Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <PawPrint className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Pet Stain & Odor Removal</span>
              </div>
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">24/7 Water Damage Restoration</span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Air Duct Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <Sofa className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Upholstery Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Area Rug Cleaning</span>
              </div>
              <div className="flex items-center gap-2">
                <Store className="w-5 h-5 text-orange-600" />
                <span className="text-gray-700">Commercial (Main Street Welcome!)</span>
              </div>
            </div>
            <div className="text-center mt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-orange-700 font-bold hover:text-orange-800 transition-colors"
              >
                View All Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Communities Served */}
          <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-amber-300 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Serving These Tomball Communities:</h3>
            <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-700">
              <span className="bg-amber-100 px-3 py-1 rounded-full">Old Town Tomball</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Rosehill</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Northpointe</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Tomball Estates</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Creekside Park</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Willow Wood</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Tomball West</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Hufsmith Area</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">Rural Tomball Properties</span>
              <span className="bg-amber-100 px-3 py-1 rounded-full">And All of Tomball</span>
            </div>
            <p className="text-center text-gray-600 mt-4">Plus: Magnolia, Spring, Cypress, Klein, The Woodlands areas</p>
            <div className="text-center mt-6">
              <Link
                href="#neighborhoods"
                className="inline-flex items-center gap-2 text-orange-700 font-bold hover:text-orange-800 transition-colors"
              >
                View Complete Coverage Map
                <MapPin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Final Message */}
          <div className="text-center bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-10 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Join 165+ Happy Tomball Customers</h3>
            <p className="text-xl mb-6">Small-town friendly. Professional results. Fair prices. Tomball values.</p>
            <p className="text-2xl font-bold mb-8">Serving Tomball Since 1990</p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 bg-white text-orange-700 px-10 py-5 rounded-lg font-bold text-xl hover:bg-amber-50 transition-colors shadow-2xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782 Today
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
