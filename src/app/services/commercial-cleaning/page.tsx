export const dynamic = 'force-dynamic'

import { Metadata } from 'next'
import Link from 'next/link'
import {
  Building2,
  CheckCircle,
  Shield,
  Clock,
  Award,
  Star,
  Phone,
  Mail,
  ArrowRight,
  ChevronDown,
  Users,
  Sparkles,
  AlertTriangle,
  Home,
  Droplet,
  Zap,
  TrendingUp,
  DollarSign,
  Calendar,
  Briefcase,
  ShoppingBag,
  Heart,
  Utensils,
  GraduationCap,
  Hotel,
  Dumbbell,
  Church,
  Package,
  Target,
  FileText,
  BarChart,
  TrendingDown,
  Activity,
  Wind,
  Truck,
  Wrench,
  Settings,
  MapPinned,
  RefreshCw,
  Leaf,
  XCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Commercial Floor Cleaning Houston | Office, Retail, Medical | Dirt Free',
  description: 'Professional commercial floor cleaning in Houston. TRUCK POWERED carpet & tile cleaning for offices, retail, restaurants, medical facilities. After-hours available. 35+ years experience. Call (713) 730-2782',
  keywords: 'commercial floor cleaning Houston, office carpet cleaning, retail floor cleaning, commercial tile cleaning, restaurant floor cleaning Houston, medical facility cleaning, property management cleaning',
  openGraph: {
    title: 'Commercial Floor Cleaning Houston - Dirt Free',
    description: 'TRUCK POWERED commercial cleaning. After-hours service. Minimal disruption. Professional results.',
    type: 'website',
  },
}

export default function CommercialCleaningPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "serviceType": "Commercial Floor Cleaning",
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
            }
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-slate-800 to-slate-900 text-white py-20 md:py-28">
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
                  <Building2 className="w-4 h-4" />
                  Commercial Specialists
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                  <Shield className="w-4 h-4" />
                  Fully Insured
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Commercial Floor Cleaning Services in Houston
              </h1>

              <p className="text-xl md:text-2xl mb-8 text-slate-200">
                Professional TRUCK POWERED Cleaning for Offices, Retail, Restaurants & More
              </p>

              {/* Key Benefits */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Minimal Business Disruption - After-Hours Available</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Fast Drying Times - Back to Business Quickly</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">Professional Results That Impress Clients</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <span className="text-lg">TRUCK POWERED Industrial Equipment</span>
                </li>
              </ul>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
                >
                  Get Commercial Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-slate-800 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782
                </a>
              </div>

              <p className="mt-6 text-sm text-slate-300">
                Flexible Scheduling • Free Site Assessment
              </p>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/60">
                  <Building2 className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm">Hero Image: Professional office/commercial space</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS IMPACT SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Your Floors Affect Your Bottom Line
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Professional Floor Care Is a Business Investment, Not an Expense
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-gray-700 mb-6">
              First impressions matter in business. When clients, customers, or patients walk into your facility, they're forming opinions before anyone says a word. Clean, well-maintained floors communicate professionalism, attention to detail, and quality standards.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              But the impact goes beyond appearances:
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Employee Health & Productivity */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Employee Health & Productivity 💼</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Poor indoor air quality reduces employee productivity by up to 15%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Allergens and contaminants in carpets cause sick days and decreased focus</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Clean work environments improve morale and retention</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Healthier employees mean lower healthcare costs</span>
                </li>
              </ul>
            </div>

            {/* Customer Perception & Revenue */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Customer Perception & Revenue 💰</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>75% of customers form first impression within 90 seconds</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Clean facilities signal quality and professionalism</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Dirty or worn floors drive customers to competitors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Professional appearance supports premium pricing</span>
                </li>
              </ul>
            </div>

            {/* Asset Protection */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Asset Protection 🏢</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Commercial flooring represents significant capital investment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Regular professional cleaning extends floor lifespan by years</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Preventive maintenance costs far less than replacement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">•</span>
                  <span>Protect your $5-$20 per sq ft flooring investment</span>
                </li>
              </ul>
            </div>

            {/* Operational Efficiency */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Operational Efficiency ⚡</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Fast drying times minimize business disruption</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>After-hours service available for zero downtime</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>Reduced in-house cleaning overhead</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>One vendor for all floor types (carpet, tile, stone)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-center">The Bottom Line:</h3>
            <p className="text-lg mb-6">
              Professional commercial floor cleaning isn't a cost - it's an investment in your business that pays returns through:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>Improved customer perception and sales</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>Increased employee productivity and retention</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>Extended floor lifespan and reduced replacement costs</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>Enhanced professional reputation</span>
              </div>
            </div>
            <p className="text-lg mt-6 text-center font-semibold">
              We understand business. We deliver results.
            </p>
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIES WE SERVE SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Specialized Cleaning for Your Industry
          </h2>
          <p className="text-lg text-center text-gray-600 mb-12">
            35+ years serving every type of commercial facility
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Office Buildings */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Office Buildings & Corporate</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Open office carpet cleaning</li>
                  <li>• Conference room maintenance</li>
                  <li>• Lobby and reception areas</li>
                  <li>• Break room tile cleaning</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Improved employee productivity</li>
                  <li>• Professional client impressions</li>
                  <li>• After-hours scheduling</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Evening or weekend service</p>
            </div>

            {/* Retail */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Retail & Shopping Centers</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Sales floor cleaning</li>
                  <li>• Fitting room maintenance</li>
                  <li>• Back-of-house areas</li>
                  <li>• Entrance zone care</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Enhanced shopping experience</li>
                  <li>• Customer safety (slip resistance)</li>
                  <li>• Brand image protection</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: After closing or early morning</p>
            </div>

            {/* Medical */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Medical & Dental Offices</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Waiting room carpet</li>
                  <li>• Exam room floors</li>
                  <li>• Reception areas</li>
                  <li>• Sanitization available</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Patient health and safety</li>
                  <li>• Infection control support</li>
                  <li>• Health compliance</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: After hours or weekends</p>
            </div>

            {/* Restaurants */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Utensils className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Restaurants & Food Service</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Dining area carpet/tile</li>
                  <li>• Kitchen deep cleaning</li>
                  <li>• Bar area floors</li>
                  <li>• Grease removal</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Health inspection compliance</li>
                  <li>• Slip/fall prevention</li>
                  <li>• Odor elimination</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: After closing hours</p>
            </div>

            {/* Property Management */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Property Management</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Common area maintenance</li>
                  <li>• Lobby/hallway cleaning</li>
                  <li>• Amenity centers</li>
                  <li>• Turnover cleaning</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Tenant satisfaction</li>
                  <li>• Property value maintenance</li>
                  <li>• Streamlined vendor mgmt</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Flexible scheduling</p>
            </div>

            {/* Education */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Educational Facilities</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Classroom carpet cleaning</li>
                  <li>• Administrative offices</li>
                  <li>• Cafeteria tile/grout</li>
                  <li>• Library areas</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Student/staff health</li>
                  <li>• Summer deep cleaning</li>
                  <li>• Budget-friendly plans</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Summer breaks, weekends</p>
            </div>

            {/* Hotels */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Hotel className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Hotels & Hospitality</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Guest room carpets</li>
                  <li>• Lobby maintenance</li>
                  <li>• Meeting/banquet halls</li>
                  <li>• Restaurant areas</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Guest satisfaction</li>
                  <li>• Online review ratings</li>
                  <li>• Brand standards</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Coordinated with occupancy</p>
            </div>

            {/* Fitness */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Fitness Centers & Gyms</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Workout area floors</li>
                  <li>• Locker room tile/grout</li>
                  <li>• Reception areas</li>
                  <li>• Studio classrooms</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Member health and safety</li>
                  <li>• Odor control</li>
                  <li>• Member retention</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Off-peak or overnight</p>
            </div>

            {/* Churches */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Church className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Churches & Worship</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Sanctuary carpets</li>
                  <li>• Fellowship halls</li>
                  <li>• Administrative offices</li>
                  <li>• Children's areas</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Welcoming environment</li>
                  <li>• Special event prep</li>
                  <li>• Sacred space care</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: Weekdays, event coordination</p>
            </div>

            {/* Professional Services */}
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Professional Services</h3>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Services:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Reception/waiting areas</li>
                  <li>• Conference rooms</li>
                  <li>• Partner offices</li>
                  <li>• Restroom tile</li>
                </ul>
              </div>

              <div className="mb-4">
                <p className="font-semibold text-sm text-gray-900 mb-2">Benefits:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Client confidence</li>
                  <li>• Professional brand image</li>
                  <li>• Confidentiality respect</li>
                </ul>
              </div>

              <p className="text-xs text-slate-600 italic">Typical: After business hours</p>
              <p className="text-xs text-slate-500 mt-2">(Law, Accounting, Consulting, Financial)</p>
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-xl p-8 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Not Listed? We Serve Virtually All Commercial Facilities</h3>
            <p className="text-lg mb-6">
              Every industry has unique needs. Call us to discuss your specific requirements and how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-6 py-3 rounded-lg transition-colors"
              >
                Request Industry-Specific Quote
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL ADVANTAGES SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Why Businesses Choose Dirt Free Commercial Services
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Commercial floor cleaning isn't just residential cleaning at a larger scale. We solve the unique challenges your business faces.
          </p>

          {/* The Challenge */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">The Commercial Cleaning Challenge:</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-4xl mx-auto text-center">
              Commercial environments present unique challenges that demand specialized solutions:
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
              <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <h4 className="font-bold text-gray-900">High Traffic Volume</h4>
                </div>
                <p className="text-sm text-gray-700">10x-100x more foot traffic than residential spaces</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <h4 className="font-bold text-gray-900">Time Constraints</h4>
                </div>
                <p className="text-sm text-gray-700">Must work around business hours and operations</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <h4 className="font-bold text-gray-900">Appearance Standards</h4>
                </div>
                <p className="text-sm text-gray-700">Professional image requirements year-round</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-red-500">
                <div className="flex items-start gap-3 mb-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <h4 className="font-bold text-gray-900">Vendor Management</h4>
                </div>
                <p className="text-sm text-gray-700">Need for reliable, professional partnerships</p>
              </div>
            </div>
          </div>

          {/* The Solution */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Commercial Solutions:</h3>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* TRUCK POWERED Equipment */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Truck className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">TRUCK POWERED Equipment</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Our truck-mounted systems provide 10x more cleaning power than portable units—critical for high-traffic commercial spaces.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Superior dirt extraction from deep in carpet fibers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Faster drying times (1-2 hours vs 6-12 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Longer-lasting results in heavy traffic areas</span>
                  </li>
                </ul>
              </div>

              {/* Fast Drying */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Minimal Business Disruption</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Fast drying times mean your business gets back to normal quickly—critical when every hour of downtime costs money.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Floors dry in 1-2 hours (not 6-12 hours)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>After-hours and weekend service available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Coordinated scheduling around your operations</span>
                  </li>
                </ul>
              </div>

              {/* Flexible Scheduling */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Business-Focused Scheduling</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  We work when it's convenient for your business—not the other way around.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Evening and overnight service available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Weekend and holiday scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Emergency rapid-response service</span>
                  </li>
                </ul>
              </div>

              {/* Comprehensive Service */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Settings className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Complete Floor Care</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  One trusted vendor for all your commercial flooring needs.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Carpet, tile, stone, VCT, upholstery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Air duct and water damage restoration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Simplified vendor management</span>
                  </li>
                </ul>
              </div>

              {/* Professional Team */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Professional & Insured</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Experienced technicians you can trust in your facility.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Uniformed, background-checked technicians</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Fully licensed and insured</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>IICRC certified technicians</span>
                  </li>
                </ul>
              </div>

              {/* Recurring Programs */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Maintenance Programs</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Proactive floor care keeps your facility looking professional year-round.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Monthly, quarterly, or custom schedules</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Priority scheduling and contract pricing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Preventive care extends floor lifespan</span>
                  </li>
                </ul>
              </div>

              {/* Multi-Location */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <MapPinned className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Multi-Location Capability</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Consistent service across all your Houston-area locations.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Coordinated scheduling across sites</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Consistent quality standards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Single point of contact for billing</span>
                  </li>
                </ul>
              </div>

              {/* Green Options */}
              <div className="bg-white rounded-xl p-8 shadow-md border-t-4 border-blue-600">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Eco-Friendly Options</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Green cleaning solutions for health-conscious businesses.
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Chemical-free hot water extraction available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Eco-certified cleaning products</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Safe for employees and customers</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience the Dirt Free Difference?</h3>
            <p className="text-lg mb-6">
              Let us show you why Houston businesses have trusted us for over 35 years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-blue-600 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get Your Free Commercial Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE OFFERINGS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Complete Commercial Floor Care Solutions
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            One vendor for all your commercial flooring needs
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Commercial Carpet Cleaning */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Commercial Carpet Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Hot water extraction (steam cleaning) specifically calibrated for high-traffic commercial environments.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>High-traffic area specialists</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Stain and spot treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Deodorization and sanitization</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Fast drying (1-2 hours)</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: From $0.15-$0.30 per sq ft (volume discounts available)</p>
            </div>

            {/* Tile & Grout Cleaning */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Droplet className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Tile & Grout Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Professional tile and grout restoration for lobbies, kitchens, bathrooms, and entryways.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Deep grout line cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Optional grout sealing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Ceramic, porcelain, natural stone</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Commercial kitchen certified</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: From $0.75-$1.50 per sq ft (sealing extra)</p>
            </div>

            {/* Natural Stone Care */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Natural Stone Cleaning & Sealing</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Specialized care for marble, granite, travertine, and other natural stone surfaces.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Stone-safe cleaning products</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Polishing and honing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Penetrating sealers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Stain removal specialists</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: Custom quotes based on stone type and condition</p>
            </div>

            {/* Commercial Upholstery */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Commercial Upholstery Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Professional cleaning for office chairs, lobby furniture, waiting room seating, and more.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Office chairs and task seating</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Reception and waiting areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Conference room furniture</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Fabric protection available</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: From $35-$75 per chair, sofas by linear foot</p>
            </div>

            {/* VCT & Hard Surface */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">VCT & Hard Surface Floor Care</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Strip, clean, seal, and finish services for vinyl composite tile and other hard surface flooring.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Strip and wax services</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Top scrub and recoat</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Burnishing and buffing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Maintenance programs</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: From $0.30-$0.75 per sq ft depending on service</p>
            </div>

            {/* Air Duct Cleaning */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Wind className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Commercial Air Duct Cleaning</h3>
              </div>
              <p className="text-gray-700 mb-4">
                NADCA-certified commercial HVAC system cleaning for improved air quality and system efficiency.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>NADCA certified technicians</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Source removal method</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Dryer vent cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Indoor air quality testing</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: Custom quotes based on system size and complexity</p>
            </div>

            {/* Water Damage Restoration */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Emergency Water Damage Restoration</h3>
              </div>
              <p className="text-gray-700 mb-4">
                24/7 emergency response for floods, leaks, and water emergencies in commercial facilities.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>24/7 emergency response</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Water extraction and drying</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Moisture detection equipment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span>Insurance claim assistance</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic font-semibold">Call immediately for emergency service: (713) 730-2782</p>
            </div>

            {/* Specialty Services */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Specialty Services</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Additional commercial cleaning services to meet your specific needs.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Odor removal and deodorization</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Pet stain and odor treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Carpet stretching and repair</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Area rug pickup and cleaning</span>
                </li>
              </ul>
              <p className="text-xs text-gray-600 italic">Pricing: Custom quotes based on specific needs</p>
            </div>
          </div>

          {/* Commercial Minimums & Notes */}
          <div className="bg-slate-100 rounded-xl p-8 max-w-4xl mx-auto mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Commercial Service Notes:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Service Minimums:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Typical minimum: $250-$500 per service call</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Waived for maintenance contract clients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Volume and multi-location discounts available</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Free on-site assessment and quote</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Pre-treatment and spot treatment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Post-service walkthrough and inspection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need a Custom Service Package?</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              We can create a tailored cleaning program for your specific facility and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Request Custom Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Speak with Commercial Specialist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MAINTENANCE PROGRAMS SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Commercial Maintenance Programs
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Proactive floor care that protects your investment and keeps your facility looking professional year-round
          </p>

          {/* Program Options Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Monthly Program */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-blue-600">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Monthly Program</h3>
                <p className="text-sm text-gray-600">High-Traffic Facilities</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Monthly deep cleaning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Priority scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>20-25% contract discount</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Emergency service included</span>
                </li>
              </ul>
              <p className="text-xs text-blue-600 font-semibold">Best for: Retail, Restaurants, Medical</p>
            </div>

            {/* Quarterly Program */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-cyan-600">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quarterly Program</h3>
                <p className="text-sm text-gray-600">Standard Traffic</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Cleaning every 3 months</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Flexible scheduling</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>15-20% contract discount</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Seasonal deep cleaning</span>
                </li>
              </ul>
              <p className="text-xs text-cyan-600 font-semibold">Best for: Offices, Professional Services</p>
            </div>

            {/* Semi-Annual Program */}
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border-t-4 border-indigo-600">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Semi-Annual Program</h3>
                <p className="text-sm text-gray-600">Moderate Traffic</p>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Cleaning twice per year</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Spring and fall service</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>10-15% contract discount</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Pre-scheduled service</span>
                </li>
              </ul>
              <p className="text-xs text-indigo-600 font-semibold">Best for: Churches, Schools, Light Offices</p>
            </div>

            {/* Custom Program */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Custom Program</h3>
                <p className="text-sm opacity-90">Tailored to Your Needs</p>
              </div>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Flexible frequency</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Mixed service types</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Multi-location coordination</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Custom pricing package</span>
                </li>
              </ul>
              <p className="text-xs font-semibold">Best for: Property Management, Franchises</p>
            </div>
          </div>

          {/* Benefits of Maintenance Programs */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose a Maintenance Contract?</h3>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Financial Benefits */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Financial Benefits</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Save 15-25%</strong> vs. one-time service pricing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Predictable budgeting with locked-in rates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>No service call minimums</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Extend floor lifespan and delay replacement costs</span>
                  </li>
                </ul>
              </div>

              {/* Operational Benefits */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Operational Benefits</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Priority scheduling and guaranteed service windows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>One less vendor to manage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Emergency service priority response</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>Same technicians who know your facility</span>
                  </li>
                </ul>
              </div>

              {/* Quality Benefits */}
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">Quality Benefits</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Proactive care prevents major issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Consistent professional appearance year-round</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Regular maintenance is easier than restoration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>Healthier indoor air quality for employees</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contract Features */}
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto mb-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">All Maintenance Contracts Include:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>Dedicated Account Manager</strong> - Your single point of contact</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>Flexible Scheduling</strong> - We work around your business hours</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>Quality Guarantee</strong> - We'll re-clean if you're not satisfied</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>Service Reports</strong> - Documented service history</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>No Long-Term Lock-In</strong> - Cancel anytime with 30 days notice</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700"><strong>Rate Lock Guarantee</strong> - Rates locked for contract period</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Simplify Your Floor Care?</h3>
            <p className="text-lg mb-6 opacity-90">
              Let us create a custom maintenance program that fits your facility and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Get Your Maintenance Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-slate-800 font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
            <p className="text-sm mt-4 opacity-75">Ask about our current new client specials</p>
          </div>
        </div>
      </section>

      {/* 7. SCHEDULING & LOGISTICS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Flexible Scheduling That Works Around Your Business
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            We understand that minimizing disruption is critical for your operations
          </p>

          {/* Scheduling Options */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">After-Hours Service</h3>
              <p className="text-sm text-gray-700">
                Evenings, nights, and early mornings when your facility is closed
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Weekend Service</h3>
              <p className="text-sm text-gray-700">
                Saturday and Sunday service for minimal business impact
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Emergency Service</h3>
              <p className="text-sm text-gray-700">
                24/7 rapid response for floods, spills, and urgent situations
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Coordinated Scheduling</h3>
              <p className="text-sm text-gray-700">
                Zone-by-zone or phased cleaning for large facilities
              </p>
            </div>
          </div>

          {/* Logistics We Handle */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Logistics We Handle for You</h3>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-slate-50 rounded-xl p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Access & Security</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Work with your building security and access protocols</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Background-checked, uniformed technicians</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Documented arrival/departure procedures</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Badge/credential compliance if required</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 rounded-xl p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Parking & Equipment Access</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Truck-mounted systems park outside (hoses run inside)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Coordinate with property management for parking access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Elevators, freight access, and loading docks coordinated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Minimal equipment footprint during service</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 rounded-xl p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Communication & Coordination</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Pre-service confirmation calls/emails</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>On-site point of contact designated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Service completion notification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Follow-up quality check within 24-48 hours</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 rounded-xl p-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Insurance & Billing</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Certificate of Insurance (COI) provided upon request</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>W-9 forms available for vendor setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Net 30 payment terms for approved accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Detailed invoicing with service documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Typical Service Timeline */}
          <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 max-w-4xl mx-auto mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What to Expect: Typical Service Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Initial Contact & Assessment</h4>
                  <p className="text-sm text-gray-700">
                    Phone consultation followed by on-site walkthrough. We assess square footage, flooring types, soil levels, and special requirements.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Detailed Quote & Scheduling</h4>
                  <p className="text-sm text-gray-700">
                    Receive detailed written quote within 24-48 hours. Once approved, we coordinate scheduling that works for your facility's calendar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Pre-Service Preparation</h4>
                  <p className="text-sm text-gray-700">
                    We confirm service date, arrival time, access instructions, and any special requirements. You'll know exactly when we're arriving and who to expect.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Service Day</h4>
                  <p className="text-sm text-gray-700">
                    Our uniformed team arrives on time, performs thorough cleaning, and leaves your facility ready for business. Most areas dry within 1-2 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  5
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Follow-Up & Quality Check</h4>
                  <p className="text-sm text-gray-700">
                    We follow up within 24-48 hours to ensure you're completely satisfied. Any concerns are addressed immediately at no additional charge.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Schedule Your Service?</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Contact us today to discuss scheduling options that work for your facility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                Request Free Site Assessment
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRICING & QUOTES SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Transparent Commercial Pricing
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Every facility is unique. We provide detailed written quotes tailored to your specific needs.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {/* What Affects Pricing */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What Affects Your Quote:</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <strong>Square Footage:</strong> Total area requiring service
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <strong>Flooring Type:</strong> Carpet, tile, stone, VCT, etc.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <strong>Soil Level:</strong> Light, moderate, or heavy soiling
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <strong>Frequency:</strong> One-time vs. recurring maintenance
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <strong>Special Requirements:</strong> After-hours, tight timelines, specific products
                  </div>
                </li>
              </ul>
            </div>

            {/* Investment Ranges */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold mb-6">Typical Investment Ranges:</h3>
              <div className="space-y-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Small Office (1,000-2,500 sq ft)</h4>
                  <p className="text-sm opacity-90">$250-$500 per service</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Medium Facility (2,500-5,000 sq ft)</h4>
                  <p className="text-sm opacity-90">$500-$1,200 per service</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Large Facility (5,000-10,000 sq ft)</h4>
                  <p className="text-sm opacity-90">$1,200-$2,500 per service</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-bold mb-2">Extra Large (10,000+ sq ft)</h4>
                  <p className="text-sm opacity-90">Custom quote - volume discounts apply</p>
                </div>
              </div>
              <p className="text-xs mt-4 opacity-75">*Ranges are estimates for standard carpet cleaning. Other services priced separately.</p>
            </div>
          </div>

          {/* How to Get a Quote */}
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto mb-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Three Ways to Get Your Quote:</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Call Us</h4>
                <p className="text-sm text-gray-700 mb-3">
                  Speak with a commercial specialist
                </p>
                <a href="tel:7137302782" className="text-blue-600 font-semibold hover:underline">
                  (713) 730-2782
                </a>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Email Us</h4>
                <p className="text-sm text-gray-700 mb-3">
                  Send your facility details
                </p>
                <a href="mailto:dirtfreecarpet@ymail.com" className="text-blue-600 font-semibold hover:underline">
                  dirtfreecarpet@ymail.com
                </a>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Online Form</h4>
                <p className="text-sm text-gray-700 mb-3">
                  Request a detailed quote online
                </p>
                <Link href="/quote" className="text-blue-600 font-semibold hover:underline">
                  Get Quote →
                </Link>
              </div>
            </div>
          </div>

          {/* Value Promise */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Our Pricing Promise:</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left mb-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Transparent & Detailed:</strong> No hidden fees or surprise charges
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Competitive Rates:</strong> Fair pricing backed by superior service
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Volume Discounts:</strong> Better rates for larger facilities and recurring service
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Value Beyond Price:</strong> Experience, equipment, and service quality included
                </div>
              </div>
            </div>
            <p className="text-lg font-semibold">
              We're not the cheapest—but we deliver the best value for your investment.
            </p>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION - Commercial-Specific Questions */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Common questions from facility managers and business owners
          </p>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                q: "Do you offer after-hours and weekend service?",
                a: "Yes! We understand minimizing business disruption is critical. We regularly provide service during evenings, nights, early mornings, and weekends. Many of our commercial clients prefer service when their facility is closed."
              },
              {
                q: "What's your minimum charge for commercial service?",
                a: "Our typical minimum is $250-$500 depending on location and service type. However, minimums are waived for maintenance contract clients, and volume discounts apply for larger facilities."
              },
              {
                q: "How long will it take for floors to dry?",
                a: "With our truck-mounted hot water extraction, most commercial carpet dries in 1-2 hours (vs. 6-12 hours with portable units). Tile and hard surface floors are typically dry within 30-60 minutes. Fast drying is critical for commercial operations."
              },
              {
                q: "Are you licensed and insured?",
                a: "Absolutely. We're fully licensed and carry comprehensive commercial liability insurance. We provide Certificates of Insurance (COI) and W-9 forms upon request for your vendor management process."
              },
              {
                q: "Can you handle multi-location facilities?",
                a: "Yes! We serve multi-location businesses throughout the Greater Houston area. We can coordinate scheduling across all your locations and provide consolidated billing for simplified vendor management."
              },
              {
                q: "What payment terms do you offer?",
                a: "We accept all major credit cards, checks, and ACH transfers. For approved commercial accounts, we offer Net 30 payment terms. Detailed invoices are provided with service documentation."
              },
              {
                q: "How far in advance do we need to schedule?",
                a: "For routine service, we prefer 1-2 weeks notice to ensure your preferred date/time. However, we understand businesses have tight deadlines—we'll work to accommodate rush requests when possible. Maintenance contract clients receive priority scheduling."
              },
              {
                q: "Do you provide emergency water damage service?",
                a: "Yes. We offer 24/7 emergency response for floods, leaks, and water damage. Fast response is critical to minimize downtime and prevent mold growth. Call (713) 730-2782 immediately for emergency service."
              },
              {
                q: "What makes your service different from other commercial cleaners?",
                a: "Three key differences: (1) TRUCK POWERED equipment (10x more powerful than portables), (2) 35+ years of commercial experience, and (3) business-focused service—we understand operational efficiency, vendor management, and professional appearance standards."
              },
              {
                q: "Can you work around our business hours and operations?",
                a: "Absolutely. We specialize in coordinating around business operations. Whether you need zone-by-zone cleaning, phased service, or complete after-hours service, we'll create a schedule that minimizes disruption."
              },
              {
                q: "Do you offer maintenance contracts?",
                a: "Yes! Our maintenance programs (monthly, quarterly, semi-annual, or custom) provide 15-25% savings vs. one-time pricing, priority scheduling, no minimums, and predictable budgeting. Most commercial clients choose maintenance contracts."
              },
              {
                q: "What happens if we're not satisfied with the service?",
                a: "We'll return immediately to re-clean any areas at no additional charge. Our goal is 100% satisfaction. With 35+ years in business, our reputation depends on quality commercial service."
              },
              {
                q: "Can you provide references from similar businesses?",
                a: "Yes. We've served Houston businesses across virtually every industry for 35+ years. We're happy to provide references from facilities similar to yours."
              },
              {
                q: "Do you use eco-friendly/green cleaning products?",
                a: "Yes! We offer chemical-free hot water extraction and eco-certified cleaning products. Many medical facilities, schools, and health-conscious businesses choose our green cleaning options."
              },
              {
                q: "How do I get started?",
                a: "Contact us for a free on-site assessment. We'll evaluate your facility, discuss your needs and schedule, and provide a detailed written quote. Most quotes are provided within 24-48 hours. Call (713) 730-2782 or request a quote online."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-3">
                  <span className="text-blue-600 flex-shrink-0">Q:</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-gray-700 ml-8">
                  <span className="text-green-600 font-bold">A:</span> {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-6">
              Have a question not answered here?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:7137302782"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Us: (713) 730-2782
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors"
              >
                <Mail className="w-5 h-5" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. WHY CHOOSE US - Commercial Focus */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Why Houston Businesses Choose Dirt Free
          </h2>
          <p className="text-xl text-center mb-12 max-w-3xl mx-auto opacity-90">
            Over 35 years of commercial cleaning excellence in Greater Houston
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Superior Equipment</h3>
              <p className="opacity-90">
                TRUCK POWERED systems provide 10x more cleaning power than portable units. Critical for high-traffic commercial environments.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Business-Focused Service</h3>
              <p className="opacity-90">
                We understand operational efficiency, vendor management, and professional appearance standards. We work around YOUR schedule.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Comprehensive Capabilities</h3>
              <p className="opacity-90">
                One vendor for carpet, tile, stone, VCT, upholstery, air ducts, and water damage. Simplify your vendor management.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">35+ Years Experience</h3>
              <p className="opacity-90">
                Since 1990, we've served thousands of Houston businesses. IICRC certified technicians and NADCA certified air duct cleaning.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Professional & Reliable</h3>
              <p className="opacity-90">
                Background-checked, uniformed technicians. Fully licensed and insured. COI and W-9 provided upon request. Same technicians who know your facility.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Value Beyond Price</h3>
              <p className="opacity-90">
                Maintenance contracts save 15-25%. Volume discounts available. We're not the cheapest—but we deliver superior results and service.
              </p>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Trusted by Houston Businesses Since 1990</h3>
            <p className="text-lg mb-4 opacity-90">
              From small offices to large multi-location facilities, Houston businesses trust Dirt Free for professional floor care.
            </p>
            <p className="font-semibold text-xl">
              Join hundreds of satisfied commercial clients who count on us for reliable, professional service.
            </p>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA SECTION - Business Partnership Focus */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Partner with Houston's Commercial Cleaning Experts?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how we can keep your facility looking professional year-round while minimizing disruption to your operations.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Getting Started is Easy:</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  1
                </div>
                <h4 className="font-bold text-lg mb-2">Contact Us</h4>
                <p className="text-sm opacity-90">
                  Call, email, or submit an online quote request
                </p>
              </div>
              <div>
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  2
                </div>
                <h4 className="font-bold text-lg mb-2">Free Assessment</h4>
                <p className="text-sm opacity-90">
                  We visit your facility for a detailed walkthrough
                </p>
              </div>
              <div>
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mb-3">
                  3
                </div>
                <h4 className="font-bold text-lg mb-2">Get Your Quote</h4>
                <p className="text-sm opacity-90">
                  Receive detailed proposal within 24-48 hours
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            <a
              href="tel:7137302782"
              className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-5 rounded-lg text-xl transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" />
              Call (713) 730-2782
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-slate-800 font-bold px-10 py-5 rounded-lg text-xl transition-colors shadow-xl"
            >
              Get Free Quote
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-sm opacity-75">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Free On-Site Assessment</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>No Obligation Quote</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>24-48 Hour Response</span>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-lg font-semibold mb-4">Serving Greater Houston's Businesses Since 1990</p>
            <p className="text-sm opacity-75">
              Houston • Katy • Sugar Land • Cypress • The Woodlands • Pearland • Spring • Tomball
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
