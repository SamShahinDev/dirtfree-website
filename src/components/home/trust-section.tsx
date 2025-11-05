import { Shield, Star } from 'lucide-react'

export function TrustSection() {
  return (
    <>
      {/* Trust Badges Section */}
      <section className="py-16 md:py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Licensed, Certified, and Trusted
            </h2>
            <p className="text-lg text-slate-400">
              Your peace of mind is our priority
            </p>
          </div>

          {/* Simplified 4-Column Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">

            {/* 36 Years - Emphasis on the number */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-xl"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-8 text-center hover:border-slate-600 transition-all">
                <div className="text-6xl font-bold text-white mb-2">36</div>
                <div className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">Years</div>
                <p className="text-xs text-slate-400">Established 1989</p>
              </div>
            </div>

            {/* BBB */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-500/10 to-transparent rounded-xl"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-8 text-center hover:border-slate-600 transition-all">
                <div className="text-4xl font-bold text-white mb-2">BBB</div>
                <div className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">Accredited</div>
                <p className="text-xs text-slate-400">B+ Rating</p>
              </div>
            </div>

            {/* Licensed & Insured */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-500/10 to-transparent rounded-xl"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-8 text-center hover:border-slate-600 transition-all">
                <Shield className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <div className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">Insured</div>
                <p className="text-xs text-slate-400">& Bonded</p>
              </div>
            </div>

            {/* IICRC */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-500/10 to-transparent rounded-xl"></div>
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 p-8 text-center hover:border-slate-600 transition-all">
                <div className="text-3xl font-bold text-white mb-2">IICRC</div>
                <div className="text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2">Certified</div>
                <p className="text-xs text-slate-400">Professional</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Bar Section */}
      <section className="relative py-16 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.3),transparent_50%)]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                2,350<span className="text-blue-400">+</span>
              </div>
              <div className="text-sm text-slate-300 font-medium">
                Happy Customers
              </div>
            </div>

            {/* Stat 2 */}
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                36
              </div>
              <div className="text-sm text-slate-300 font-medium">
                Years Experience
              </div>
            </div>

            {/* Stat 3 */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                <span className="text-4xl md:text-5xl font-bold text-white">4.5</span>
                <Star className="w-8 h-8 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="text-sm text-slate-300 font-medium">
                Average Rating
              </div>
            </div>

            {/* Stat 4 */}
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                100<span className="text-green-400">%</span>
              </div>
              <div className="text-sm text-slate-300 font-medium">
                Satisfaction Guarantee
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
