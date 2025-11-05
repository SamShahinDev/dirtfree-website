'use client';

import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Award,
  Shield,
  Star
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* Column 1: About/Contact */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Dirt Free Carpet
            </h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Houston's trusted carpet cleaning experts since 1989. Professional, reliable, and guaranteed results.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:7137302782"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors group"
              >
                <div className="flex-shrink-0 w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">(713) 730-2782</span>
              </a>

              <a
                href="mailto:info@dirtfreecarpet.com"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors group"
              >
                <div className="flex-shrink-0 w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">info@dirtfreecarpet.com</span>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="flex-shrink-0 w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">
                  Houston, TX<br />
                  Serving Greater Houston Area
                </span>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="flex-shrink-0 w-9 h-9 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-sm">
                  Mon-Fri: 8am-6pm<br />
                  Sat: 9am-4pm
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Get Free Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/services/carpet-cleaning"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Carpet Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/tile-grout"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Tile & Grout Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/upholstery"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Upholstery Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/pet-stain-removal"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Pet Stain Removal
                </Link>
              </li>
              <li>
                <Link
                  href="/services/water-damage"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Water Damage Restoration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/air-duct"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Air Duct Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/commercial"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Commercial Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Service Areas */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Service Areas</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/service-areas/houston"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Houston
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas/katy"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Katy
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas/sugar-land"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Sugar Land
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas/cypress"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Cypress
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas/the-woodlands"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  The Woodlands
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas/pearland"
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm inline-block"
                >
                  Pearland
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-blue-400 hover:text-blue-300 transition-colors text-sm inline-block font-medium"
                >
                  View All Areas →
                </Link>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-base font-bold text-white mb-3">Follow Us</h4>
              <div className="flex items-center gap-2">
                <a
                  href="https://facebook.com/dirtfreecarpet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com/dirtfreecarpet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com/dirtfreecarpet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Trust Badges Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-400" />
              <span>36 Years in Business</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span>Licensed & Insured</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-blue-400" />
              <span>BBB Accredited</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-blue-400" />
              <span>4.9★ Rated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <p>
              © {currentYear} Dirt Free Carpet. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-policy"
                className="hover:text-blue-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-blue-400 transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/sitemap.xml"
                className="hover:text-blue-400 transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
